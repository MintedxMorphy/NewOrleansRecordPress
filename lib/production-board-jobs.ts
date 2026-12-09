import { getAirtableJobs, isAirtableConfigured } from './airtable';
import { getNORPJobs } from './norp-sheet';
import { applyProductionLogInferences } from './production-log-inference';
import { earliestDueDate } from './press-queue-order';
import {
  effectivePressMachineForRow,
  isQcOrLaterStage,
  normalizeBoardStage,
  type PressMachine,
  type PressMachineDisplay,
  type PressMachineSource,
} from './press-machine';
import {
  evaluateTestPressing,
  isYesValue,
  parseTestPressingCount,
} from './test-pressings';

const STAGE_RANK: Record<string, number> = {
  pre_production: 1,
  press_queue: 2,
  now_pressing: 3,
  quality_control: 4,
  sleeving: 5,
  assembly: 6,
  shipping: 7,
  completed: 8,
};

const SOURCE_RANK: Record<string, number> = {
  airtable_dashboard_stage: 4,
  production_logs: 3,
  airtable_fields: 2,
};

function cleanKey(value = '') {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function matrixKey(value = '') {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function stringValue(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) return value.map(stringValue).filter(Boolean).join(', ');
  return String(value).trim();
}

function isRealMatrix(value = '') {
  const normalized = matrixKey(value);
  return normalized.length >= 4 && !['tbc', 'tbd', 'na', 'none', 'unknown'].includes(normalized);
}

function isSplitBatch(job: any) {
  return String(job.dash_notes || job['Dash Notes'] || '').toLowerCase().includes('[split batch]');
}

function parseQuantity(value: unknown) {
  const parsed = Number(String(value ?? '').replace(/,/g, '').trim());
  return Number.isFinite(parsed) ? parsed : 0;
}

function variantSignature(job: any) {
  return `${cleanKey(job.colors || job.Colors || '')}::${cleanKey(job.quantity || job.Quantity || '')}`;
}

function runLabelFromNotes(notes: unknown) {
  const match = String(notes ?? '').match(/\[Run\s+(\d+)\s*\/\s*(\d+)\]/i);
  return match ? `Run ${match[1]}/${match[2]}` : '';
}

function formatVariantLabel(colors: string, quantity: string, runLabel = '') {
  const parts: string[] = [];
  if (colors) parts.push(colors);
  if (quantity) parts.push(`(${quantity})`);
  if (runLabel) parts.push(runLabel);
  return parts.join(' ').trim();
}

function stageRank(stage: unknown) {
  return STAGE_RANK[normalizeBoardStage(stage)] || 1;
}

function earliestStage(group: Array<Record<string, any>>) {
  let best = normalizeBoardStage(group[0]?.stage);
  let bestRank = stageRank(best);
  for (const job of group) {
    const normalized = normalizeBoardStage(job.stage);
    const rank = stageRank(normalized);
    if (rank < bestRank) {
      best = normalized;
      bestRank = rank;
    }
  }
  return best;
}

function betterJob(a: any, b: any) {
  const sourceDiff = (SOURCE_RANK[b.stage_source] || 0) - (SOURCE_RANK[a.stage_source] || 0);
  if (sourceDiff > 0) return b;
  if (sourceDiff < 0) return a;

  const stageDiff = stageRank(b.stage) - stageRank(a.stage);
  if (stageDiff > 0) return b;
  if (stageDiff < 0) return a;

  const orderA = Number(a.dashboard_order);
  const orderB = Number(b.dashboard_order);
  if (Number.isFinite(orderA) && Number.isFinite(orderB) && orderB < orderA) return b;

  return a;
}

function summarizeGroupPress(group: Array<Record<string, any>>): {
  press_machine: PressMachineDisplay;
  press_machine_source: PressMachineSource;
  press_auto_machine: PressMachineDisplay;
  press_override: string;
} {
  const evaluations = group.map(row => effectivePressMachineForRow(row));
  const effectiveSet = new Set(evaluations.map(e => e.machine).filter((m): m is PressMachine => Boolean(m)));
  const autoSet = new Set(evaluations.map(e => e.autoMachine).filter((m): m is PressMachine => Boolean(m)));
  const overrideSet = new Set(evaluations.map(e => e.overrideMachine).filter((m): m is PressMachine => Boolean(m)));

  const press_machine: PressMachineDisplay =
    effectiveSet.has('finebilt') && effectiveSet.has('warmtone')
      ? 'both'
      : effectiveSet.has('finebilt')
        ? 'finebilt'
        : effectiveSet.has('warmtone')
          ? 'warmtone'
          : 'unassigned';

  const press_auto_machine: PressMachineDisplay =
    autoSet.has('finebilt') && autoSet.has('warmtone')
      ? 'both'
      : autoSet.has('finebilt')
        ? 'finebilt'
        : autoSet.has('warmtone')
          ? 'warmtone'
          : 'unassigned';

  const allManualSame = evaluations.every(e => e.overrideMachine !== null) && overrideSet.size === 1;
  const anyManual = evaluations.some(e => e.overrideMachine !== null);
  const press_override = allManualSame ? [...overrideSet][0] : '';
  const press_machine_source: PressMachineSource =
    press_machine === 'unassigned'
      ? 'unassigned'
      : allManualSame || (anyManual && press_machine !== 'both')
        ? 'manual'
        : 'auto';

  return {
    press_machine,
    press_machine_source,
    press_auto_machine,
    press_override,
  };
}

function sharedTestPressingFields(group: Array<Record<string, any>>) {
  const pickYesOrFirst = (keys: string[]) => {
    const values = group
      .map(row => keys.map(key => stringValue(row[key])).find(Boolean) || '')
      .filter(Boolean);
    return values.find(val => isYesValue(val)) || values[0] || '';
  };

  const countValues = group
    .map(row => stringValue(row.test_pressings_count ?? row['Test pressings'] ?? row['Test pressing']))
    .filter(Boolean);
  const test_pressings_count =
    countValues.find(val => parseTestPressingCount(val) !== null) || countValues[0] || '';

  return {
    stampers: pickYesOrFirst(['stampers', 'Stampers', 'Stampers Done', 'Plates', 'Plating']),
    test_pressings_count,
    test_pressings_pressed: pickYesOrFirst([
      'test_pressings_pressed',
      'Test Pressings Pressed?',
      'Test Pressings Pressed',
      'Test Pressing Pressed?',
      'Test Pressing Pressed',
      'TPs Pressed?',
      'TPs Pressed',
      'TP Pressed?',
      'TP Pressed',
    ]),
    test_pressings_sent: pickYesOrFirst(['test_pressings_sent', 'Sent?', 'Test Pressings Sent', 'TP Sent', 'TPs Sent']),
    test_pressings_approved: pickYesOrFirst(['test_pressings_approved', 'approved?', 'Approved?', 'Test Pressings Approved', 'TP Approved', 'TPs Approved']),
  };
}

function withTestPressingSummary<T extends Record<string, any>>(
  job: T,
  shared?: ReturnType<typeof sharedTestPressingFields>,
) {
  const merged = shared
    ? {
        ...job,
        ...(shared.stampers ? { stampers: shared.stampers } : {}),
        ...(shared.test_pressings_count ? { test_pressings_count: shared.test_pressings_count } : {}),
        ...(shared.test_pressings_pressed ? { test_pressings_pressed: shared.test_pressings_pressed } : {}),
        ...(shared.test_pressings_sent ? { test_pressings_sent: shared.test_pressings_sent } : {}),
        ...(shared.test_pressings_approved ? { test_pressings_approved: shared.test_pressings_approved } : {}),
      }
    : job;
  const summary = evaluateTestPressing(merged, merged.stage);
  return {
    ...merged,
    tp_status: summary.status,
    tp_count: summary.count !== null ? String(summary.count) : '',
    tp_label: summary.label,
  };
}

function enrichSingleJob<T extends Record<string, any>>(job: T) {
  const info = effectivePressMachineForRow(job);
  const stage = normalizeBoardStage(job.stage) === 'pre_production' && isYesValue(job.test_pressings_approved ?? job['approved?'])
    ? 'press_queue'
    : job.stage;
  return withTestPressingSummary({
    ...job,
    stage,
    press_machine: (info.machine ?? 'unassigned') as PressMachineDisplay,
    press_machine_source: info.source,
    press_auto_machine: (info.autoMachine ?? 'unassigned') as PressMachineDisplay,
    press_override: info.overrideMachine ?? '',
  });
}

type MergeVariantOptions = {
  stageOverride?: string;
  pressMachineOverride?: PressMachineDisplay;
  pressSplit?: boolean;
  pressSplitRole?: PressMachine;
  pressSplitGroupKey?: string;
  pressSplitPartnerStage?: string;
  pressSplitRecordIds?: string[];
  pressRecombined?: boolean;
  pressSplitEligible?: boolean;
};

function mergeVariantGroup<T extends Record<string, any>>(group: T[], options?: MergeVariantOptions) {
  const winnerPool = options?.stageOverride
    ? group.filter(job => normalizeBoardStage(job.stage) === options.stageOverride)
    : group;
  const pool = winnerPool.length ? winnerPool : group;
  const winner = pool.reduce((best, job) => betterJob(best, job), pool[0]);

  const variants = group.map(job => {
    const pressInfo = effectivePressMachineForRow(job);
    return {
      airtable_record_id: job.airtable_record_id || '',
      colors: String(job.colors || job.Colors || '').trim(),
      quantity: String(job.quantity || job.Quantity || '').trim(),
      run_label: runLabelFromNotes(job.dash_notes || job['Dash Notes']),
      press_machine: (pressInfo.machine ?? 'unassigned') as PressMachineDisplay,
      press_machine_source: pressInfo.source,
      press_auto_machine: (pressInfo.autoMachine ?? 'unassigned') as PressMachineDisplay,
      stage: normalizeBoardStage(job.stage),
    };
  }).filter(variant => variant.colors || variant.quantity);

  const seen = new Set<string>();
  const uniqueVariants = variants.filter(variant => {
    const key = `${cleanKey(variant.colors)}::${cleanKey(variant.quantity)}::${cleanKey(variant.run_label)}::${variant.press_machine}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const combinedColors = uniqueVariants
    .map(variant => formatVariantLabel(variant.colors, variant.quantity, variant.run_label))
    .join(' · ');
  const totalQuantity = group.reduce((sum, job) => sum + parseQuantity(job.quantity || job.Quantity), 0);
  const mergedRecordIds = group
    .map(job => job.airtable_record_id)
    .filter((id): id is string => Boolean(id));

  const dueDate = earliestDueDate(group);
  const pressSummary = summarizeGroupPress(group);
  const pressMachine = options?.pressMachineOverride ?? pressSummary.press_machine;

  return {
    ...winner,
    ...(options?.stageOverride ? { stage: options.stageOverride } : {}),
    ...(dueDate ? { due_date: dueDate } : {}),
    variant_count: group.length,
    duplicate_count: group.length,
    merged_record_ids: mergedRecordIds,
    variants: uniqueVariants,
    colors: combinedColors || winner.colors,
    Colors: combinedColors || winner.Colors,
    quantity: totalQuantity > 0 ? String(totalQuantity) : winner.quantity,
    Quantity: totalQuantity > 0 ? String(totalQuantity) : winner.Quantity,
    press_machine: pressMachine,
    press_machine_source: pressSummary.press_machine_source,
    press_auto_machine: pressSummary.press_auto_machine,
    press_override: pressSummary.press_override,
    ...(options?.pressSplit ? {
      press_split: true,
      press_split_role: options.pressSplitRole,
      press_split_partner_stage: options.pressSplitPartnerStage || '',
    } : {}),
    ...(options?.pressSplitGroupKey ? { press_split_group_key: options.pressSplitGroupKey } : {}),
    ...(options?.pressSplitRecordIds?.length ? { press_split_record_ids: options.pressSplitRecordIds } : {}),
    ...(options?.pressRecombined ? { press_recombined: true } : {}),
    ...(options?.pressSplitEligible ? { press_split_eligible: true } : {}),
  };
}

function dedupeKey(job: any) {
  if (isSplitBatch(job)) {
    return `split::${job.airtable_record_id || job.job_id || job.matrix}`;
  }

  const customer = cleanKey(job.customer || '');
  const rawMatrix = job.matrix || job.job_id || '';
  const matrix = matrixKey(rawMatrix);
  const orderNumber = cleanKey(job.order_number || '');

  if (isRealMatrix(rawMatrix)) return `matrix::${matrix}`;
  if (customer && orderNumber) return `${customer}::${orderNumber}`;
  if (customer) return `customer::${customer}`;
  return job.airtable_record_id || job.job_id || matrix;
}

export function dedupeBoardJobs<T extends Record<string, any>>(jobs: T[]) {
  const groups = new Map<string, T[]>();
  for (const job of jobs) {
    const key = dedupeKey(job);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(job);
  }

  const result: Array<Record<string, any>> = [];

  for (const [groupKey, rawGroup] of groups.entries()) {
    if (rawGroup.length === 1) {
      result.push(enrichSingleJob(rawGroup[0]));
      continue;
    }

    const sharedTp = sharedTestPressingFields(rawGroup);
    const groupApproved = isYesValue(sharedTp.test_pressings_approved);
    const group = rawGroup.map(row => (
      groupApproved && normalizeBoardStage(row.stage) === 'pre_production'
        ? { ...row, stage: 'press_queue' }
        : row
    ));

    const signatures = new Set(group.map(variantSignature));
    const effectiveMachines = new Set(
      group.map(row => effectivePressMachineForRow(row).machine).filter((m): m is PressMachine => Boolean(m))
    );

    if (signatures.size === 1 && effectiveMachines.size <= 1) {
      const winner = group.reduce((best, job) => betterJob(best, job), group[0]);
      const dueDate = earliestDueDate(group);
      const mergedRecordIds = group
        .map(job => job.airtable_record_id)
        .filter((id): id is string => Boolean(id));
      const pressSummary = summarizeGroupPress(group);
      result.push(withTestPressingSummary({
        ...winner,
        ...(dueDate ? { due_date: dueDate } : {}),
        duplicate_count: group.length,
        ...(mergedRecordIds.length ? { merged_record_ids: mergedRecordIds } : {}),
        ...pressSummary,
      }, sharedTp));
      continue;
    }

    // Partition multi-variant rows by effective press machine
    const finebiltRows: T[] = [];
    const warmtoneRows: T[] = [];
    const unassignedRows: T[] = [];

    for (const row of group) {
      const { machine } = effectivePressMachineForRow(row);
      if (machine === 'finebilt') finebiltRows.push(row);
      else if (machine === 'warmtone') warmtoneRows.push(row);
      else unassignedRows.push(row);
    }

    const needsBothMachines = finebiltRows.length > 0 && warmtoneRows.length > 0;
    if (!needsBothMachines) {
      result.push(withTestPressingSummary(mergeVariantGroup(group), sharedTp));
      continue;
    }

    const allRecordIds = group
      .map(job => job.airtable_record_id)
      .filter((id): id is string => Boolean(id));
    const allPreProduction = group.every(row => normalizeBoardStage(row.stage) === 'pre_production');
    const allQcOrLater = group.every(row => isQcOrLaterStage(row.stage));

    if (allPreProduction) {
      // Stay 1 combined card while in Pre-Production
      result.push(withTestPressingSummary(mergeVariantGroup(group, {
        pressSplitEligible: true,
        pressSplitGroupKey: groupKey,
        pressSplitRecordIds: allRecordIds,
      }), sharedTp));
      continue;
    }

    if (allQcOrLater) {
      // Both halves reached QC or later: recombine into 1 card in the earliest column
      const earliest = earliestStage(group);
      result.push(withTestPressingSummary(mergeVariantGroup(group, {
        stageOverride: earliest,
        pressRecombined: true,
        pressSplitGroupKey: groupKey,
        pressSplitRecordIds: allRecordIds,
      }), sharedTp));
      continue;
    }

    // Active split across Finebilt and Warmtone
    const finebiltHalf = [...finebiltRows, ...unassignedRows];
    const warmtoneHalf = warmtoneRows;
    const finebiltWinnerStage = normalizeBoardStage(
      finebiltHalf.reduce((best, job) => betterJob(best, job), finebiltHalf[0]).stage
    );
    const warmtoneWinnerStage = normalizeBoardStage(
      warmtoneHalf.reduce((best, job) => betterJob(best, job), warmtoneHalf[0]).stage
    );

    const finebiltCard = withTestPressingSummary(finebiltHalf.length === 1
      ? {
          ...enrichSingleJob(finebiltHalf[0]),
          stage: finebiltWinnerStage,
          merged_record_ids: finebiltHalf.map(j => j.airtable_record_id).filter(Boolean),
          press_machine: 'finebilt' as PressMachineDisplay,
          press_split: true,
          press_split_role: 'finebilt' as PressMachine,
          press_split_group_key: groupKey,
          press_split_partner_stage: warmtoneWinnerStage,
          press_split_record_ids: allRecordIds,
        }
      : mergeVariantGroup(finebiltHalf, {
          pressMachineOverride: 'finebilt',
          pressSplit: true,
          pressSplitRole: 'finebilt',
          pressSplitGroupKey: groupKey,
          pressSplitPartnerStage: warmtoneWinnerStage,
          pressSplitRecordIds: allRecordIds,
        }), sharedTp);

    const warmtoneCard = withTestPressingSummary(warmtoneHalf.length === 1
      ? {
          ...enrichSingleJob(warmtoneHalf[0]),
          stage: warmtoneWinnerStage,
          merged_record_ids: warmtoneHalf.map(j => j.airtable_record_id).filter(Boolean),
          press_machine: 'warmtone' as PressMachineDisplay,
          press_split: true,
          press_split_role: 'warmtone' as PressMachine,
          press_split_group_key: groupKey,
          press_split_partner_stage: finebiltWinnerStage,
          press_split_record_ids: allRecordIds,
        }
      : mergeVariantGroup(warmtoneHalf, {
          pressMachineOverride: 'warmtone',
          pressSplit: true,
          pressSplitRole: 'warmtone',
          pressSplitGroupKey: groupKey,
          pressSplitPartnerStage: finebiltWinnerStage,
          pressSplitRecordIds: allRecordIds,
        }), sharedTp);

    result.push(finebiltCard, warmtoneCard);
  }

  return result as T[];
}

export function jobDetailKey(job: Record<string, any>) {
  return stringValue(job.airtable_record_id || job.job_id || job.matrix || job.MATRIX);
}

export async function loadCoreBoardJobs() {
  const source = isAirtableConfigured() ? 'airtable' : 'google_sheet';
  const baseJobs = source === 'airtable' ? await getAirtableJobs({ syncCompleted: false }) : await getNORPJobs();
  let jobs = baseJobs;
  try {
    jobs = await applyProductionLogInferences(baseJobs);
  } catch (e) {
    console.error('[production-board-jobs] production log inference failed:', e);
  }
  return { source, jobs: dedupeBoardJobs(jobs) as unknown as Array<Record<string, unknown>> };
}
