export type PressMachine = 'finebilt' | 'warmtone';
export type PressMachineDisplay = PressMachine | 'both' | 'unassigned';
export type PressMachineSource = 'manual' | 'auto' | 'unassigned';

export const PRESS_MACHINE_THRESHOLD = 250;

export const PRESS_MACHINE_LABELS: Record<PressMachineDisplay, string> = {
  finebilt: 'Finebilt',
  warmtone: 'Warmtone',
  both: 'Finebilt + Warmtone',
  unassigned: 'Press TBD',
};

const PRESS_OVERRIDE_MARKER_RE = /\[Press:\s*(Finebilt|Warmtone)\]/i;
const PRESS_OVERRIDE_MARKER_GLOBAL_RE = /\[Press:\s*(?:Finebilt|Warmtone)\]/gi;

const QC_OR_LATER_STAGES = new Set([
  'quality_control',
  'sleeving',
  'assembly',
  'shipping',
  'completed',
]);

function stringValue(value: unknown): string {
  if (value === null || value === undefined || value === false) return '';
  if (Array.isArray(value)) return value.map(stringValue).filter(Boolean).join(' ');
  return String(value).trim();
}

export function normalizeBoardStage(stage: unknown): string {
  const value = stringValue(stage).toLowerCase().replace(/[\s-]+/g, '_');
  if (value === 'press_queue_finebilt' || value === 'press_queue_warmtone' || value === 'finebilt_queue' || value === 'warmtone_queue') {
    return 'press_queue';
  }
  if (value === 'preproduction' || value === 'pre_prod' || value === 'quote' || value === 'deposit' || value === 'plates') {
    return 'pre_production';
  }
  if (value === 'approved' || value === 'test_press' || value === 'test_presses' || value === 'test_pressing' || value === 'test_pressings') {
    return 'press_queue';
  }
  if (value === 'press' || value === 'pressing' || value === 'now_pressing') return 'now_pressing';
  if (value === 'qc' || value === 'quality' || value === 'quality_control') return 'quality_control';
  if (value === 'sleeve' || value === 'sleeving') return 'sleeving';
  if (value === 'pack' || value === 'packing' || value === 'assembly') return 'assembly';
  if (value === 'ship' || value === 'shipped' || value === 'shipping') return 'shipping';
  if (value === 'paid' || value === 'paid_in_full' || value === 'complete' || value === 'completed') return 'completed';
  return value || 'pre_production';
}

export function isQcOrLaterStage(stage: unknown): boolean {
  return QC_OR_LATER_STAGES.has(normalizeBoardStage(stage));
}

export function pressOverrideFromNotes(notes: unknown): PressMachine | null {
  const match = stringValue(notes).match(PRESS_OVERRIDE_MARKER_RE);
  if (!match) return null;
  return match[1].toLowerCase() === 'warmtone' ? 'warmtone' : 'finebilt';
}

export function stripPressOverrideMarker(notes: string): string {
  return notes
    .replace(PRESS_OVERRIDE_MARKER_GLOBAL_RE, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function formatPressOverrideMarker(machine: PressMachine | null): string {
  if (machine === 'finebilt') return '[Press: Finebilt]';
  if (machine === 'warmtone') return '[Press: Warmtone]';
  return '';
}

export function withPressOverrideMarker(notes: string, machine: PressMachine | null): string {
  const cleaned = stripPressOverrideMarker(notes || '');
  const marker = formatPressOverrideMarker(machine);
  return [marker, cleaned].filter(Boolean).join('\n');
}

export function isSplatterColor(color: string): boolean {
  const text = color.toLowerCase();
  return /\bsplatters?\b/.test(text)
    || /\bsplattered\b/.test(text)
    || /\bsplats?\b/.test(text);
}

export function isGlitterColor(color: string): boolean {
  const text = color.toLowerCase();
  return /\bglitters?\b/.test(text)
    || /\bglittery\b/.test(text)
    || /\bglittered\b/.test(text);
}

// Parse a single variant's pressing quantity. Returns null for blank, TBD,
// or ambiguous text so unknown quantities never quietly default to a press.
export function parsePressQuantity(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value > 0 ? value : null;
  }
  const raw = stringValue(value);
  if (!raw) return null;

  const match = raw.match(/^(\d[\d,]*(?:\.\d+)?)\s*(?:(?:\+\s*overs?)|copies|records|units|pcs|lp|lps)?$/i);
  if (!match) return null;

  const parsed = Number(match[1].replace(/,/g, ''));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function rowColorText(row: Record<string, unknown>): string {
  return [
    row.colors,
    row.Colors,
    row.color,
    row.Color,
    row['Vinyl Color'],
    row['Vinyl Colors'],
  ].map(stringValue).filter(Boolean).join(' ');
}

function rowQuantityRaw(row: Record<string, unknown>): unknown {
  for (const key of ['quantity', 'Quantity', 'Qty', 'Run Size', 'Units']) {
    const val = row[key];
    if (val !== undefined && val !== null && String(val).trim() !== '') return val;
  }
  return '';
}

function rowDashNotes(row: Record<string, unknown>): string {
  for (const key of ['dash_notes', 'Dash Notes', 'Dashboard Notes']) {
    const val = row[key];
    if (val !== undefined && val !== null && String(val).trim() !== '') return stringValue(val);
  }
  return '';
}

// Auto-routing rules:
// - Splatter of any quantity -> Finebilt
// - Glitter of any quantity -> Finebilt
// - All other finishes (including marble, eco-mix, standard):
//   <= 250 -> Finebilt, > 250 -> Warmtone
// - Blank / TBD / non-numeric quantity (when not splatter/glitter) -> null (unassigned)
export function autoPressMachineForRow(row: Record<string, unknown>): PressMachine | null {
  const color = rowColorText(row);
  if (isSplatterColor(color) || isGlitterColor(color)) {
    return 'finebilt';
  }

  const quantity = parsePressQuantity(rowQuantityRaw(row));
  if (quantity === null) return null;
  return quantity <= PRESS_MACHINE_THRESHOLD ? 'finebilt' : 'warmtone';
}

export function effectivePressMachineForRow(row: Record<string, unknown>): {
  machine: PressMachine | null;
  autoMachine: PressMachine | null;
  overrideMachine: PressMachine | null;
  source: PressMachineSource;
} {
  const autoMachine = autoPressMachineForRow(row);
  const overrideMachine = pressOverrideFromNotes(rowDashNotes(row));
  if (overrideMachine) {
    return {
      machine: overrideMachine,
      autoMachine,
      overrideMachine,
      source: 'manual',
    };
  }
  if (autoMachine) {
    return {
      machine: autoMachine,
      autoMachine,
      overrideMachine: null,
      source: 'auto',
    };
  }
  return {
    machine: null,
    autoMachine: null,
    overrideMachine: null,
    source: 'unassigned',
  };
}
