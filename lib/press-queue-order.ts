// Press Queue order:
// 1. Due Date, earliest first. Jobs with no due date follow, by customer then matrix.
// 2. A drag writes Dashboard Order on the same numeric scale as those due dates.
//    That saved position wins over Due Date.
// Older Dashboard Order values are small ranks from the previous sort (1, 2, 77, …).
// They are not placements on this scale, so they do not override Due Date.

const DAY_MS = 86_400_000;
const MANUAL_ORDER_MIN = Date.UTC(2000, 0, 1);
const UNDATED_DAY = Date.UTC(9999, 0, 1);

type OrderJob = {
  due_date?: unknown;
  'Due Date'?: unknown;
  dashboard_order?: unknown;
  'Dashboard Order'?: unknown;
  customer?: unknown;
  matrix?: unknown;
  airtable_record_id?: unknown;
  job_id?: unknown;
  MATRIX?: unknown;
};

function text(job: OrderJob, keys: (keyof OrderJob)[]) {
  for (const key of keys) {
    const found = job[key];
    if (found !== undefined && found !== null && String(found).trim() !== '') return String(found).trim();
  }
  return '';
}

export function dueDateUtcMs(job: OrderJob): number | null {
  const raw = text(job, ['due_date', 'Due Date']);
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const ms = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return Number.isFinite(ms) ? ms : null;
  }
  if (!raw) return null;
  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatDueDate(raw: string) {
  const match = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return raw.trim();
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))));
}

// A drag saves a midpoint between neighbor keys. Those keys are due-date
// milliseconds (year 2000 or later). Smaller numbers are the old rank system.
export function pressQueueManualOrder(job: OrderJob): number | null {
  const raw = text(job, ['dashboard_order', 'Dashboard Order']);
  if (!raw) return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < MANUAL_ORDER_MIN) return null;
  return parsed;
}

function nameSlot(job: OrderJob) {
  const name = text(job, ['customer', 'matrix']).toLowerCase();
  const alphabet = '0123456789abcdefghijklmnopqrstuvwxyz';
  // Five base-36 characters fit inside one day (36^5 < 86,400,000), so
  // alphabetical order survives and a midpoint between two names stays put.
  let slot = 0;
  for (let i = 0; i < 5; i += 1) {
    slot *= 36;
    const idx = alphabet.indexOf(name[i] || '0');
    slot += idx >= 0 ? idx : 0;
  }

  const id = text(job, ['airtable_record_id', 'job_id', 'matrix', 'MATRIX']) || name;
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (Math.imul(hash, 33) + id.charCodeAt(i)) >>> 0;
  return Math.min(DAY_MS - 1, slot + (hash % 997) / 1000);
}

export function pressQueueSortKey(job: OrderJob) {
  const manual = pressQueueManualOrder(job);
  if (manual !== null) return manual;
  return (dueDateUtcMs(job) ?? UNDATED_DAY) + nameSlot(job);
}

export function comparePressQueueJobs<T extends OrderJob>(a: T, b: T) {
  const diff = pressQueueSortKey(a) - pressQueueSortKey(b);
  if (diff !== 0) return diff;
  return text(a, ['customer', 'matrix']).localeCompare(text(b, ['customer', 'matrix']));
}

export function earliestDueDate(jobs: OrderJob[]) {
  return jobs
    .map(job => text(job, ['due_date', 'Due Date']))
    .filter(date => /^\d{4}-\d{2}-\d{2}/.test(date))
    .sort()[0] || '';
}
