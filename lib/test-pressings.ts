import { normalizeBoardStage } from './press-machine';

export type TestPressingStatus =
  | 'needs_pressing'
  | 'pressed'
  | 'waiting_approval'
  | 'approved'
  | 'waiting_stampers'
  | 'not_required';

export type TestPressingSummary = {
  status: TestPressingStatus;
  count: number | null;
  stampersReceived: boolean;
  pressed: boolean;
  sent: boolean;
  approved: boolean;
  label: string;
};

function stringValue(value: unknown): string {
  if (value === null || value === undefined || value === false) return '';
  if (Array.isArray(value)) return value.map(stringValue).filter(Boolean).join(' ');
  return String(value).trim();
}

function firstValue(row: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const val = stringValue(row[key]);
    if (val) return val;
  }
  return '';
}

// Handles Airtable values like "yes", "Yes 12/4", "yes - 12/4/26", "12/4 yes",
// "yes, 12/4", or boolean true while rejecting blanks, "no", "not yet", "n/a".
export function isYesValue(value: unknown): boolean {
  if (value === true) return true;
  if (value === false || value === null || value === undefined) return false;
  const normalized = stringValue(value).toLowerCase();
  if (!normalized) return false;

  if (
    /^(?:no|n|false|0|none|n\/a|na|pending|not\s+yet|not\s+needed)\b/.test(normalized)
    || /\bnot\s+yet\b/.test(normalized)
    || /\bnot\s+approved\b/.test(normalized)
    || /\bnot\s+sent\b/.test(normalized)
    || /\bnot\s+pressed\b/.test(normalized)
    || /\bnot\s+received\b/.test(normalized)
  ) {
    return false;
  }

  return (
    /\byes\b/.test(normalized)
    || normalized === 'y'
    || /^y[\s,/-]/.test(normalized)
    || normalized === 'true'
    || normalized === '1'
    || /^(?:approved|sent|pressed|done|complete|completed|arrived|received)\b/.test(normalized)
  );
}

// Parse the required number of test pressings from the "Test pressings" column.
// Returns null for blank, 0, "no", "none", "n/a", or repress markers so only
// jobs with an explicit positive TP count are flagged as needing TPs pressed.
export function parseTestPressingCount(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value > 0 ? Math.round(value) : null;
  }
  const raw = stringValue(value);
  if (!raw) return null;
  const lower = raw.toLowerCase();
  if (['0', 'no', 'n', 'none', 'n/a', 'na', 'tbd', 'tbc', 'repress', 'not needed'].includes(lower)) {
    return null;
  }

  const match = raw.match(/^(\d+)\s*(?:tps?|test\s*pressings?|copies|records|units|pcs)?$/i);
  if (!match) return null;
  const count = Number(match[1]);
  return Number.isFinite(count) && count > 0 ? Math.round(count) : null;
}

export function formatTestPressingLabel(status: TestPressingStatus, count: number | null): string {
  if (status === 'needs_pressing' && count !== null && count > 0) {
    return `Press ${count} TP${count === 1 ? '' : 's'}`;
  }
  if (status === 'pressed') {
    return 'TPs Pressed';
  }
  if (status === 'waiting_approval') {
    return 'TP Waiting Approval';
  }
  if (status === 'approved') {
    return 'TP Approved';
  }
  if (status === 'waiting_stampers' && count !== null && count > 0) {
    return `${count} TP${count === 1 ? '' : 's'} · No Stampers`;
  }
  return '';
}

export function evaluateTestPressing(
  row: Record<string, unknown>,
  stageOverride?: unknown,
): TestPressingSummary {
  const stampersRaw = firstValue(row, ['stampers', 'Stampers', 'Stampers Done', 'Plates', 'Plating']);
  const countRaw = firstValue(row, ['test_pressings_count', 'Test pressings', 'Test pressing', 'Test Pressings', 'Test Pressing', 'TP Qty', 'TP Count']);
  const pressedRaw = firstValue(row, [
    'test_pressings_pressed',
    'Test Pressings Pressed?',
    'Test Pressings Pressed',
    'Test Pressing Pressed?',
    'Test Pressing Pressed',
    'TPs Pressed?',
    'TPs Pressed',
    'TP Pressed?',
    'TP Pressed',
  ]);
  const sentRaw = firstValue(row, ['test_pressings_sent', 'Sent?', 'Test Pressings Sent', 'TP Sent', 'TPs Sent']);
  const approvedRaw = firstValue(row, ['test_pressings_approved', 'approved?', 'Approved?', 'Test Pressings Approved', 'TP Approved', 'TPs Approved']);

  const stampersReceived = isYesValue(stampersRaw);
  const count = parseTestPressingCount(countRaw);
  const pressed = isYesValue(pressedRaw);
  const sent = isYesValue(sentRaw);
  const approved = isYesValue(approvedRaw);
  const normalizedStage = normalizeBoardStage(stageOverride ?? row.stage ?? row['Dashboard Stage']);
  const inPreProduction = normalizedStage === 'pre_production';

  let status: TestPressingStatus;
  if (approved) {
    status = 'approved';
  } else if (!inPreProduction) {
    // Already moved into Press Queue or later (manually approved or repress)
    status = 'not_required';
  } else if (sent) {
    status = 'waiting_approval';
  } else if (pressed) {
    status = 'pressed';
  } else if (stampersReceived && count !== null && count > 0) {
    status = 'needs_pressing';
  } else if (count !== null && count > 0) {
    status = 'waiting_stampers';
  } else {
    status = 'not_required';
  }

  return {
    status,
    count,
    stampersReceived,
    pressed,
    sent,
    approved,
    label: formatTestPressingLabel(status, count),
  };
}
