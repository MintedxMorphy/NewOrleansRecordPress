export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri';

export type ShiftKey = 'day' | 'night';

export type MachineId = 'warmtone' | 'finebilt_1' | 'finebilt_2';

export type RoleLaneId = 'qc' | 'production' | 'shipping' | 'operations';

export type SlotKey = MachineId | RoleLaneId;

export type StaffRole = 'press' | 'qc' | 'production' | 'shipping' | 'operations';

export type MachineStatus = 'online' | 'offline';

export interface MachineConfig {
  id: MachineId;
  name: string;
  shortName: string;
  subtitle: string;
  color: string;
  weeklyCapacity: number; // Records/week across 10 weekday shifts (5 days × 2 shifts)
  status: MachineStatus;
}

export interface RoleLaneConfig {
  id: RoleLaneId;
  name: string;
  shortName: string;
  color: string;
}

export interface EfficiencyStaffMember {
  id: string;
  name: string;
  role: StaffRole;
  /** Additional cross-trained roles (e.g. Sarah Taylor: primary 'qc', extraRoles: ['press']). */
  extraRoles?: StaffRole[];
  title: string;
  color: string;
  active: boolean;
}

export interface ShiftAssignment {
  id: string;
  staffId: string;
  day: DayKey;
  shift: ShiftKey;
  slot: SlotKey;
  /** Fraction of an 8-hour shift covered (default 1 = 8h, 0.5 = 4h, 0.75 = 6h). */
  coverageRatio?: number;
  note?: string;
}

export interface WeekSchedule {
  weekStart: string; // YYYY-MM-DD (always a Monday)
  assignments: ShiftAssignment[];
  weekNote?: string;
  updatedAt: string;
}

export interface EfficiencyBoardState {
  version: 1;
  machines: MachineConfig[];
  staff: EfficiencyStaffMember[];
  weeks: Record<string, WeekSchedule>;
  seededBaseline?: boolean;
  appliedPatches?: string[];
  updatedAt: string;
}

export const DAYS: { key: DayKey; label: string; shortLabel: string; offset: number }[] = [
  { key: 'mon', label: 'Monday', shortLabel: 'Mon', offset: 0 },
  { key: 'tue', label: 'Tuesday', shortLabel: 'Tue', offset: 1 },
  { key: 'wed', label: 'Wednesday', shortLabel: 'Wed', offset: 2 },
  { key: 'thu', label: 'Thursday', shortLabel: 'Thu', offset: 3 },
  { key: 'fri', label: 'Friday', shortLabel: 'Fri', offset: 4 },
];

export const SHIFTS: { key: ShiftKey; label: string; shortLabel: string; timeLabel: string; hours: number }[] = [
  { key: 'day', label: 'Day Shift', shortLabel: 'Day', timeLabel: '8am – 4pm', hours: 8 },
  { key: 'night', label: 'Night Shift', shortLabel: 'Night', timeLabel: '4pm – 12am', hours: 8 },
];

export const SHIFTS_PER_WEEK = DAYS.length * SHIFTS.length; // 10 weekday shifts

export const MACHINE_IDS: MachineId[] = ['warmtone', 'finebilt_1', 'finebilt_2'];

export const DEFAULT_MACHINES: MachineConfig[] = [
  {
    id: 'warmtone',
    name: 'WarmTone',
    shortName: 'WarmTone',
    subtitle: 'Automated Press',
    color: '#6EC6FF',
    weeklyCapacity: 4000,
    status: 'online',
  },
  {
    id: 'finebilt_1',
    name: 'Finebilt · Side 1',
    shortName: 'Finebilt 1',
    subtitle: 'Dual Platen — Primary Side',
    color: '#FF7A59',
    weeklyCapacity: 2000,
    status: 'online',
  },
  {
    id: 'finebilt_2',
    name: 'Finebilt · Side 2',
    shortName: 'Finebilt 2',
    subtitle: 'Dual Platen — Bringing Online',
    color: '#F59E0B',
    weeklyCapacity: 2000,
    status: 'offline',
  },
];

export const ROLE_LANES: RoleLaneConfig[] = [
  { id: 'qc', name: 'Quality Control', shortName: 'QC', color: '#A78BFA' },
  { id: 'production', name: 'Production & Prep', shortName: 'Prod', color: '#C9A84C' },
  { id: 'shipping', name: 'Shipping & Receiving', shortName: 'Shipping', color: '#5DCAA5' },
  { id: 'operations', name: 'Operations & Support', shortName: 'Ops', color: '#94A3B8' },
];

export const ROLE_LABELS: Record<StaffRole, { label: string; color: string }> = {
  press: { label: 'Press', color: '#6EC6FF' },
  qc: { label: 'QC', color: '#A78BFA' },
  production: { label: 'Production', color: '#C9A84C' },
  shipping: { label: 'Shipping', color: '#5DCAA5' },
  operations: { label: 'Operations', color: '#94A3B8' },
};

export const STAFF_PALETTE = [
  '#6EC6FF',
  '#FF7A59',
  '#5DCAA5',
  '#A78BFA',
  '#F59E0B',
  '#F472B6',
  '#38BDF8',
  '#34D399',
  '#FB923C',
  '#C084FC',
  '#FACC15',
];

const VALID_DAYS = new Set<string>(DAYS.map((d) => d.key));
const VALID_SHIFTS = new Set<string>(SHIFTS.map((s) => s.key));
const VALID_SLOTS = new Set<string>([
  ...MACHINE_IDS,
  ...ROLE_LANES.map((r) => r.id),
]);
const VALID_ROLES = new Set<string>(['press', 'qc', 'production', 'shipping', 'operations']);

export function isMachineSlot(slot: SlotKey): slot is MachineId {
  return slot === 'warmtone' || slot === 'finebilt_1' || slot === 'finebilt_2';
}

export function normalizeCoverage(ratio?: number): number {
  if (typeof ratio !== 'number' || !Number.isFinite(ratio)) return 1;
  // Support 1-hour increments (0.125 = 1h of an 8h shift) up to full shift (1 = 8h)
  return Math.max(0.125, Math.min(1, Math.round(ratio * 8) / 8));
}

/** Return all roles (primary + cross-trained extraRoles) for a staff member. */
export function staffRoles(member: Pick<EfficiencyStaffMember, 'role' | 'extraRoles'>): StaffRole[] {
  const seen = new Set<StaffRole>([member.role]);
  const out: StaffRole[] = [member.role];
  for (const r of member.extraRoles || []) {
    if (!seen.has(r)) {
      seen.add(r);
      out.push(r);
    }
  }
  return out;
}

export function staffHasRole(
  member: Pick<EfficiencyStaffMember, 'role' | 'extraRoles'>,
  role: StaffRole,
): boolean {
  return member.role === role || Boolean(member.extraRoles?.includes(role));
}

export function formatStaffRoles(member: Pick<EfficiencyStaffMember, 'role' | 'extraRoles'>): string {
  return staffRoles(member)
    .map((r) => ROLE_LABELS[r].label)
    .join(' / ');
}

export const CROSS_TRAINED_ROLES_PATCH = 'cross-trained-roles-v1';
export const JEN_AUGUST_EMILY_PATCH = 'jen-august-emily-schedule-v1';

const DEFAULT_EXTRA_ROLES: Record<string, StaffRole[]> = {
  'sarah-taylor': ['press'],
  'jon-smith': ['qc'],
  'brice-white': ['shipping'],
};

/** Additional shop-floor staff tracked on the Efficiency Board beyond team.json */
export const EXTRA_EFFICIENCY_STAFF: EfficiencyStaffMember[] = [
  {
    id: 'jon-smith',
    name: 'Jon Smith',
    role: 'press',
    extraRoles: ['qc'],
    title: 'Press Operator / QC',
    color: '#38BDF8',
    active: true,
  },
  {
    id: 'emily',
    name: 'Emily',
    role: 'qc',
    title: 'Quality Control',
    color: '#F472B6',
    active: true,
  },
];

export const JEN_AUGUST_EMILY_ASSIGNMENTS: ShiftAssignment[] = [
  // Jennifer Dante: QC Night Shift (4pm–12am) Mon–Fri
  { id: 'base-jen-mon', staffId: 'jennifer-dante', day: 'mon', shift: 'night', slot: 'qc' },
  { id: 'base-jen-tue', staffId: 'jennifer-dante', day: 'tue', shift: 'night', slot: 'qc' },
  { id: 'base-jen-wed', staffId: 'jennifer-dante', day: 'wed', shift: 'night', slot: 'qc' },
  { id: 'base-jen-thu', staffId: 'jennifer-dante', day: 'thu', shift: 'night', slot: 'qc' },
  { id: 'base-jen-fri', staffId: 'jennifer-dante', day: 'fri', shift: 'night', slot: 'qc' },

  // August Cullaro: QC Night Shift (4pm–12am) Mon–Fri
  { id: 'base-august-mon', staffId: 'august-cullaro', day: 'mon', shift: 'night', slot: 'qc' },
  { id: 'base-august-tue', staffId: 'august-cullaro', day: 'tue', shift: 'night', slot: 'qc' },
  { id: 'base-august-wed', staffId: 'august-cullaro', day: 'wed', shift: 'night', slot: 'qc' },
  { id: 'base-august-thu', staffId: 'august-cullaro', day: 'thu', shift: 'night', slot: 'qc' },
  { id: 'base-august-fri', staffId: 'august-cullaro', day: 'fri', shift: 'night', slot: 'qc' },

  // Emily (new hire): QC Day Shift (8am–4pm) Mon, Wed, Thu
  { id: 'base-emily-mon', staffId: 'emily', day: 'mon', shift: 'day', slot: 'qc' },
  { id: 'base-emily-wed', staffId: 'emily', day: 'wed', shift: 'day', slot: 'qc' },
  { id: 'base-emily-thu', staffId: 'emily', day: 'thu', shift: 'day', slot: 'qc' },
];

/** Apply one-time cross-trained role defaults without overwriting later manual edits. */
export function applyStaffRolePatches(state: EfficiencyBoardState): EfficiencyBoardState {
  const patches = state.appliedPatches || [];
  if (patches.includes(CROSS_TRAINED_ROLES_PATCH)) return state;
  const staff = state.staff.map((person) => {
    const defaults = DEFAULT_EXTRA_ROLES[person.id];
    if (!defaults) return person;
    const merged = Array.from(
      new Set([...(person.extraRoles || []), ...defaults]),
    ).filter((r) => r !== person.role);
    return merged.length > 0 ? { ...person, extraRoles: merged } : person;
  });
  return {
    ...state,
    staff,
    appliedPatches: [...patches, CROSS_TRAINED_ROLES_PATCH],
  };
}

/** One-time additive patch adding Jen & August (Mon–Fri Night QC) and Emily (Mon/Wed/Thu Day QC) without overwriting existing edits. */
export function applySchedulePatches(
  state: EfficiencyBoardState,
  weekStart: string,
): EfficiencyBoardState {
  const patches = state.appliedPatches || [];
  if (patches.includes(JEN_AUGUST_EMILY_PATCH)) return state;
  const normalized = getMondayIso(weekStart);
  const existingWeek = state.weeks[normalized] || createEmptyWeek(normalized);
  const existingKeys = new Set(
    existingWeek.assignments.map((a) => `${a.staffId}:${a.day}:${a.shift}:${a.slot}`),
  );
  const additions = JEN_AUGUST_EMILY_ASSIGNMENTS.filter(
    (a) => !existingKeys.has(`${a.staffId}:${a.day}:${a.shift}:${a.slot}`),
  );
  return {
    ...state,
    weeks: {
      ...state.weeks,
      [normalized]: {
        ...existingWeek,
        assignments: [...existingWeek.assignments, ...additions],
      },
    },
    appliedPatches: [...patches, JEN_AUGUST_EMILY_PATCH],
  };
}

export function mergeExtraEfficiencyStaff(
  base: EfficiencyStaffMember[],
): EfficiencyStaffMember[] {
  const existing = new Set(base.map((s) => s.id));
  const merged = [...base];
  for (const extra of EXTRA_EFFICIENCY_STAFF) {
    if (!existing.has(extra.id)) {
      merged.push({ ...extra });
      existing.add(extra.id);
    }
  }
  return merged;
}

/** Starting baseline weekly schedule for the shop floor. */
export function createBaselineWeekSchedule(weekStart: string): WeekSchedule {
  const normalized = getMondayIso(weekStart);
  const assignments: ShiftAssignment[] = [
    // Blake Quick: WarmTone Mon–Thu Day (8am–4pm)
    { id: 'base-blake-mon', staffId: 'blake-quick', day: 'mon', shift: 'day', slot: 'warmtone' },
    { id: 'base-blake-tue', staffId: 'blake-quick', day: 'tue', shift: 'day', slot: 'warmtone' },
    { id: 'base-blake-wed', staffId: 'blake-quick', day: 'wed', shift: 'day', slot: 'warmtone' },
    { id: 'base-blake-thu', staffId: 'blake-quick', day: 'thu', shift: 'day', slot: 'warmtone' },

    // Jon Smith: Finebilt Side 1 Mon, Tue, Thu Day (8am–4pm); WarmTone Fri Day (8am–4pm)
    { id: 'base-jon-mon', staffId: 'jon-smith', day: 'mon', shift: 'day', slot: 'finebilt_1' },
    { id: 'base-jon-tue', staffId: 'jon-smith', day: 'tue', shift: 'day', slot: 'finebilt_1' },
    { id: 'base-jon-thu', staffId: 'jon-smith', day: 'thu', shift: 'day', slot: 'finebilt_1' },
    { id: 'base-jon-fri', staffId: 'jon-smith', day: 'fri', shift: 'day', slot: 'warmtone' },

    // Sarah Taylor: QC Mon–Fri Day (8am–4pm) + 1h staggered lunch relief on Finebilt Side 1 (Mon, Tue, Thu)
    { id: 'base-sarah-qc-mon', staffId: 'sarah-taylor', day: 'mon', shift: 'day', slot: 'qc', note: 'Stagger lunch w/ Jon' },
    { id: 'base-sarah-qc-tue', staffId: 'sarah-taylor', day: 'tue', shift: 'day', slot: 'qc', note: 'Stagger lunch w/ Jon' },
    { id: 'base-sarah-qc-wed', staffId: 'sarah-taylor', day: 'wed', shift: 'day', slot: 'qc' },
    { id: 'base-sarah-qc-thu', staffId: 'sarah-taylor', day: 'thu', shift: 'day', slot: 'qc', note: 'Stagger lunch w/ Jon' },
    { id: 'base-sarah-qc-fri', staffId: 'sarah-taylor', day: 'fri', shift: 'day', slot: 'qc' },
    { id: 'base-sarah-fb1-mon', staffId: 'sarah-taylor', day: 'mon', shift: 'day', slot: 'finebilt_1', coverageRatio: 0.125, note: 'Lunch relief (1h)' },
    { id: 'base-sarah-fb1-tue', staffId: 'sarah-taylor', day: 'tue', shift: 'day', slot: 'finebilt_1', coverageRatio: 0.125, note: 'Lunch relief (1h)' },
    { id: 'base-sarah-fb1-thu', staffId: 'sarah-taylor', day: 'thu', shift: 'day', slot: 'finebilt_1', coverageRatio: 0.125, note: 'Lunch relief (1h)' },

    // Patrick Bailey (Pat): Pre-Production Mon, Wed, Fri Day (8am–4pm)
    { id: 'base-pat-mon', staffId: 'patrick-bailey', day: 'mon', shift: 'day', slot: 'production', note: 'Pre-Production' },
    { id: 'base-pat-wed', staffId: 'patrick-bailey', day: 'wed', shift: 'day', slot: 'production', note: 'Pre-Production' },
    { id: 'base-pat-fri', staffId: 'patrick-bailey', day: 'fri', shift: 'day', slot: 'production', note: 'Pre-Production' },

    // Jennifer Dante & August Cullaro (Mon–Fri Night QC) + Emily (Mon/Wed/Thu Day QC)
    ...JEN_AUGUST_EMILY_ASSIGNMENTS.map((a) => ({ ...a })),
  ];

  return {
    weekStart: normalized,
    assignments,
    weekNote: 'Sarah covers Jon\'s 1h lunch on Finebilt Side 1 (Mon/Tue/Thu) so Side 1 runs nonstop.',
    updatedAt: new Date().toISOString(),
  };
}

export function inferRoleFromTeamMember(member: {
  title?: string;
  department?: string;
}): StaffRole {
  const hay = `${member.title || ''} ${member.department || ''}`.toLowerCase();
  if (hay.includes('press')) return 'press';
  if (hay.includes('quality') || hay.includes('qc')) return 'qc';
  if (hay.includes('production') || hay.includes('graphic')) return 'production';
  if (hay.includes('shipping') || hay.includes('fulfillment')) return 'shipping';
  return 'operations';
}

export function seedStaffFromTeam(
  teamMembers: Array<{ id?: string; name?: string; title?: string; department?: string }>,
): EfficiencyStaffMember[] {
  const seen = new Set<string>();
  const result: EfficiencyStaffMember[] = [];
  teamMembers.forEach((member, idx) => {
    const name = String(member.name || '').trim();
    if (!name) return;
    const baseId =
      String(member.id || '')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-') ||
      name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    let id = baseId;
    let counter = 2;
    while (seen.has(id)) {
      id = `${baseId}-${counter++}`;
    }
    seen.add(id);
    result.push({
      id,
      name,
      role: inferRoleFromTeamMember(member),
      title: String(member.title || member.department || 'Staff').trim(),
      color: STAFF_PALETTE[idx % STAFF_PALETTE.length],
      active: true,
    });
  });
  return result;
}

/** Format a local Date as YYYY-MM-DD without UTC drift. */
export function formatIsoDateLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parse YYYY-MM-DD into a UTC noon Date for safe calendar math. */
export function parseIsoDate(iso: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) {
    const now = new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0));
  }
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0));
}

export function formatUtcDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Return the Monday (YYYY-MM-DD) for any given YYYY-MM-DD date (or today if omitted). */
export function getMondayIso(isoOrDate?: string | Date): string {
  const base =
    typeof isoOrDate === 'string'
      ? parseIsoDate(isoOrDate)
      : isoOrDate instanceof Date
        ? new Date(Date.UTC(isoOrDate.getFullYear(), isoOrDate.getMonth(), isoOrDate.getDate(), 12, 0, 0))
        : (() => {
            const now = new Date();
            return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0));
          })();
  const dayOfWeek = base.getUTCDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  base.setUTCDate(base.getUTCDate() + diffToMonday);
  return formatUtcDate(base);
}

/** Shift a YYYY-MM-DD date by N days. */
export function addDaysIso(iso: string, days: number): string {
  const d = parseIsoDate(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return formatUtcDate(d);
}

/** Format a Monday weekStart as e.g. "Dec 14 – Dec 18, 2026". */
export function formatWeekRange(weekStart: string): string {
  const mon = parseIsoDate(weekStart);
  const fri = parseIsoDate(addDaysIso(weekStart, 4));
  const monMonth = mon.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  const friMonth = fri.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  const monDay = mon.getUTCDate();
  const friDay = fri.getUTCDate();
  const monYear = mon.getUTCFullYear();
  const friYear = fri.getUTCFullYear();
  if (monYear !== friYear) {
    return `${monMonth} ${monDay}, ${monYear} – ${friMonth} ${friDay}, ${friYear}`;
  }
  if (monMonth === friMonth) {
    return `${monMonth} ${monDay} – ${friDay}, ${friYear}`;
  }
  return `${monMonth} ${monDay} – ${friMonth} ${friDay}, ${friYear}`;
}

export function formatShortDayDate(weekStart: string, dayOffset: number): string {
  const d = parseIsoDate(addDaysIso(weekStart, dayOffset));
  const month = d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  return `${month} ${d.getUTCDate()}`;
}

export function createEmptyWeek(weekStart: string): WeekSchedule {
  return {
    weekStart: getMondayIso(weekStart),
    assignments: [],
    weekNote: '',
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultState(
  seededStaff: EfficiencyStaffMember[] = [],
): EfficiencyBoardState {
  return {
    version: 1,
    machines: DEFAULT_MACHINES.map((m) => ({ ...m })),
    staff: seededStaff.map((s) => ({ ...s })),
    weeks: {},
    updatedAt: new Date().toISOString(),
  };
}

export function sanitizeEfficiencyState(
  raw: unknown,
  fallbackStaff: EfficiencyStaffMember[] = [],
): EfficiencyBoardState {
  if (!raw || typeof raw !== 'object') {
    return createDefaultState(fallbackStaff);
  }
  const obj = raw as Record<string, unknown>;

  // Machines: preserve all 3 canonical machines in order, allowing status & weeklyCapacity overrides
  const rawMachines = Array.isArray(obj.machines) ? obj.machines : [];
  const rawMachineMap = new Map<string, Record<string, unknown>>();
  for (const item of rawMachines) {
    if (item && typeof item === 'object' && typeof (item as Record<string, unknown>).id === 'string') {
      rawMachineMap.set(String((item as Record<string, unknown>).id), item as Record<string, unknown>);
    }
  }
  const machines: MachineConfig[] = DEFAULT_MACHINES.map((def) => {
    const found = rawMachineMap.get(def.id);
    if (!found) return { ...def };
    const cap = Number(found.weeklyCapacity);
    const weeklyCapacity =
      Number.isFinite(cap) && cap >= 100 && cap <= 50000 ? Math.round(cap) : def.weeklyCapacity;
    const status: MachineStatus = found.status === 'online' || found.status === 'offline' ? found.status : def.status;
    return {
      ...def,
      weeklyCapacity,
      status,
    };
  });

  // Staff
  const rawStaff = Array.isArray(obj.staff) ? obj.staff : null;
  const staff: EfficiencyStaffMember[] = [];
  const seenStaffIds = new Set<string>();
  if (rawStaff && rawStaff.length > 0) {
    rawStaff.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      const rec = item as Record<string, unknown>;
      const id = String(rec.id || '').trim();
      const name = String(rec.name || '').trim();
      if (!id || !name || seenStaffIds.has(id)) return;
      seenStaffIds.add(id);
      const role = VALID_ROLES.has(String(rec.role)) ? (rec.role as StaffRole) : 'operations';
      const rawExtra = Array.isArray(rec.extraRoles) ? rec.extraRoles : [];
      const extraRoles = Array.from(
        new Set(
          rawExtra
            .map((r) => String(r))
            .filter((r): r is StaffRole => VALID_ROLES.has(r) && r !== role),
        ),
      );
      staff.push({
        id,
        name: name.slice(0, 80),
        role,
        ...(extraRoles.length > 0 ? { extraRoles } : {}),
        title: String(rec.title || '').trim().slice(0, 80) || ROLE_LABELS[role].label,
        color:
          typeof rec.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(rec.color)
            ? rec.color
            : STAFF_PALETTE[idx % STAFF_PALETTE.length],
        active: rec.active !== false,
      });
    });
  } else {
    staff.push(...fallbackStaff.map((s) => ({ ...s })));
  }

  // Weeks
  const weeks: Record<string, WeekSchedule> = {};
  if (obj.weeks && typeof obj.weeks === 'object' && !Array.isArray(obj.weeks)) {
    for (const [key, val] of Object.entries(obj.weeks as Record<string, unknown>)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !val || typeof val !== 'object') continue;
      const weekKey = getMondayIso(key);
      const wObj = val as Record<string, unknown>;
      const rawAssignments = Array.isArray(wObj.assignments) ? wObj.assignments : [];
      const seenAsgIds = new Set<string>();
      const assignments: ShiftAssignment[] = [];
      for (const a of rawAssignments) {
        if (!a || typeof a !== 'object') continue;
        const aRec = a as Record<string, unknown>;
        const id = String(aRec.id || '').trim();
        const staffId = String(aRec.staffId || '').trim();
        const day = String(aRec.day || '');
        const shift = String(aRec.shift || '');
        const slot = String(aRec.slot || '');
        if (
          !id ||
          !staffId ||
          seenAsgIds.has(id) ||
          !VALID_DAYS.has(day) ||
          !VALID_SHIFTS.has(shift) ||
          !VALID_SLOTS.has(slot)
        ) {
          continue;
        }
        seenAsgIds.add(id);
        const note = typeof aRec.note === 'string' ? aRec.note.trim().slice(0, 120) : '';
        const coverageRatio = normalizeCoverage(
          typeof aRec.coverageRatio === 'number' ? aRec.coverageRatio : 1,
        );
        assignments.push({
          id,
          staffId,
          day: day as DayKey,
          shift: shift as ShiftKey,
          slot: slot as SlotKey,
          ...(coverageRatio !== 1 ? { coverageRatio } : {}),
          ...(note ? { note } : {}),
        });
      }
      weeks[weekKey] = {
        weekStart: weekKey,
        assignments,
        weekNote: typeof wObj.weekNote === 'string' ? wObj.weekNote.trim().slice(0, 240) : '',
        updatedAt: typeof wObj.updatedAt === 'string' ? wObj.updatedAt : new Date().toISOString(),
      };
    }
  }

  const appliedPatches = Array.isArray(obj.appliedPatches)
    ? Array.from(
        new Set(
          obj.appliedPatches
            .map((p) => String(p || '').trim())
            .filter((p) => p.length > 0 && p.length <= 64),
        ),
      )
    : [];

  return {
    version: 1,
    machines,
    staff,
    weeks,
    ...(obj.seededBaseline === true ? { seededBaseline: true } : {}),
    ...(appliedPatches.length > 0 ? { appliedPatches } : {}),
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
  };
}

export interface MachineEfficiencyBreakdown {
  machine: MachineConfig;
  recordsPerShift: number;
  weightOfPlantPct: number; // e.g. 50, 25, 25
  scheduledRecords: number;
  scheduledShiftUnits: number; // e.g. 8.5 out of 10
  coveredSlots: number; // integer count of shifts with >=1 operator
  utilizationPct: number; // 0-100 of this machine's own capacity
  contributionToPlantPct: number; // 0-50 (for warmtone) or 0-25 (for finebilt)
}

export interface DayEfficiencyBreakdown {
  day: DayKey;
  fullDayCapacity: number; // e.g. 1600 records/day across all 3 machines
  activeDayCapacity: number; // e.g. 1200 records/day when Side 2 offline
  scheduledRecords: number;
  dayShiftRecords: number;
  nightShiftRecords: number;
  plantEfficiencyPct: number; // 0-100
  activeEfficiencyPct: number; // 0-100
}

export interface StaffHoursSummary {
  staffId: string;
  totalHours: number;
  pressHours: number;
  nonPressHours: number;
  shiftCount: number;
  /** Distinct (day, shift) pairs where this staff member is assigned to 2+ slots simultaneously */
  multiSlotKeys: string[]; // `${day}:${shift}`
}

export interface WeekEfficiencyReport {
  fullPlantCapacity: number; // 8,000 default
  activePlantCapacity: number; // 6,000 while Side 2 is offline
  totalScheduledRecords: number;
  /** Primary 0–100 Efficiency Score proportional to full 3-machine plant capacity */
  plantEfficiencyPct: number;
  /** Secondary 0–100 Efficiency Score out of currently ONLINE machines only */
  activeEfficiencyPct: number;
  /** Maximum achievable plantEfficiencyPct given which machines are currently online (e.g. 75%) */
  activeCeilingPct: number;
  coveredActivePressSlots: number;
  totalActivePressSlots: number;
  totalPlantPressSlots: number;
  machines: MachineEfficiencyBreakdown[];
  byDay: Record<DayKey, DayEfficiencyBreakdown>;
  byStaff: Record<string, StaffHoursSummary>;
  /** Map of `${staffId}:${day}:${shift}` -> count of assignments for conflict / dual-machine badges */
  staffSlotCounts: Record<string, number>;
}

/**
 * Compute proportional 0–100 plant efficiency, per-machine output, daily breakdown,
 * and per-staff hours for a single week schedule.
 */
export function calculateWeekEfficiency(
  machines: MachineConfig[],
  assignments: ShiftAssignment[],
): WeekEfficiencyReport {
  const fullPlantCapacity = machines.reduce((sum, m) => sum + Math.max(0, m.weeklyCapacity), 0);
  const activePlantCapacity = machines.reduce(
    (sum, m) => sum + (m.status === 'online' ? Math.max(0, m.weeklyCapacity) : 0),
    0,
  );

  // Index assignments by machine:day:shift
  const machineCellMap = new Map<string, ShiftAssignment[]>();
  const staffSlotCounts: Record<string, number> = {};
  const staffAssignmentsMap = new Map<string, ShiftAssignment[]>();

  for (const asg of assignments) {
    if (isMachineSlot(asg.slot)) {
      const cellKey = `${asg.slot}:${asg.day}:${asg.shift}`;
      const list = machineCellMap.get(cellKey);
      if (list) list.push(asg);
      else machineCellMap.set(cellKey, [asg]);
    }
    const scKey = `${asg.staffId}:${asg.day}:${asg.shift}`;
    staffSlotCounts[scKey] = (staffSlotCounts[scKey] || 0) + 1;

    const sList = staffAssignmentsMap.get(asg.staffId);
    if (sList) sList.push(asg);
    else staffAssignmentsMap.set(asg.staffId, [asg]);
  }

  const dayTotals: Record<DayKey, { dayShift: number; nightShift: number }> = {
    mon: { dayShift: 0, nightShift: 0 },
    tue: { dayShift: 0, nightShift: 0 },
    wed: { dayShift: 0, nightShift: 0 },
    thu: { dayShift: 0, nightShift: 0 },
    fri: { dayShift: 0, nightShift: 0 },
  };

  let coveredActivePressSlots = 0;
  let totalActivePressSlots = 0;
  const totalPlantPressSlots = machines.length * SHIFTS_PER_WEEK;

  const machineBreakdowns: MachineEfficiencyBreakdown[] = machines.map((machine) => {
    const recordsPerShift = machine.weeklyCapacity / SHIFTS_PER_WEEK;
    const weightOfPlantPct =
      fullPlantCapacity > 0 ? (machine.weeklyCapacity / fullPlantCapacity) * 100 : 0;

    let scheduledRecords = 0;
    let scheduledShiftUnits = 0;
    let coveredSlots = 0;

    if (machine.status === 'online') {
      totalActivePressSlots += SHIFTS_PER_WEEK;
      for (const day of DAYS) {
        for (const shift of SHIFTS) {
          const cellAsgs = machineCellMap.get(`${machine.id}:${day.key}:${shift.key}`) || [];
          if (cellAsgs.length === 0) continue;
          // Multiple operators on one machine still produce at max 100% of that machine's rated speed
          const coverage = Math.min(
            1,
            cellAsgs.reduce((maxCov, a) => Math.max(maxCov, normalizeCoverage(a.coverageRatio)), 0),
          );
          const recs = recordsPerShift * coverage;
          scheduledRecords += recs;
          scheduledShiftUnits += coverage;
          coveredSlots += 1;
          coveredActivePressSlots += 1;
          if (shift.key === 'day') dayTotals[day.key].dayShift += recs;
          else dayTotals[day.key].nightShift += recs;
        }
      }
    }

    const utilizationPct =
      machine.weeklyCapacity > 0 ? (scheduledRecords / machine.weeklyCapacity) * 100 : 0;
    const contributionToPlantPct =
      fullPlantCapacity > 0 ? (scheduledRecords / fullPlantCapacity) * 100 : 0;

    return {
      machine,
      recordsPerShift,
      weightOfPlantPct,
      scheduledRecords: Math.round(scheduledRecords),
      scheduledShiftUnits: Math.round(scheduledShiftUnits * 100) / 100,
      coveredSlots,
      utilizationPct: Math.round(utilizationPct),
      contributionToPlantPct,
    };
  });

  const totalScheduledRecords = Math.round(
    machineBreakdowns.reduce((sum, mb) => sum + mb.scheduledRecords, 0),
  );

  const plantEfficiencyPct =
    fullPlantCapacity > 0
      ? Math.min(100, Math.round((totalScheduledRecords / fullPlantCapacity) * 100))
      : 0;
  const activeEfficiencyPct =
    activePlantCapacity > 0
      ? Math.min(100, Math.round((totalScheduledRecords / activePlantCapacity) * 100))
      : 0;
  const activeCeilingPct =
    fullPlantCapacity > 0
      ? Math.min(100, Math.round((activePlantCapacity / fullPlantCapacity) * 100))
      : 0;

  const fullDayCapacity = fullPlantCapacity / DAYS.length;
  const activeDayCapacity = activePlantCapacity / DAYS.length;

  const byDay = {} as Record<DayKey, DayEfficiencyBreakdown>;
  for (const day of DAYS) {
    const dayShiftRecords = Math.round(dayTotals[day.key].dayShift);
    const nightShiftRecords = Math.round(dayTotals[day.key].nightShift);
    const scheduledRecords = dayShiftRecords + nightShiftRecords;
    byDay[day.key] = {
      day: day.key,
      fullDayCapacity: Math.round(fullDayCapacity),
      activeDayCapacity: Math.round(activeDayCapacity),
      scheduledRecords,
      dayShiftRecords,
      nightShiftRecords,
      plantEfficiencyPct:
        fullDayCapacity > 0 ? Math.min(100, Math.round((scheduledRecords / fullDayCapacity) * 100)) : 0,
      activeEfficiencyPct:
        activeDayCapacity > 0
          ? Math.min(100, Math.round((scheduledRecords / activeDayCapacity) * 100))
          : 0,
    };
  }

  // Per-staff hours summary (de-duplicate simultaneous dual-machine shifts so hours aren't double-counted!)
  const byStaff: Record<string, StaffHoursSummary> = {};
  for (const [staffId, list] of staffAssignmentsMap.entries()) {
    const byShiftSlot = new Map<string, { pressCov: number; nonPressCov: number; count: number }>();
    for (const a of list) {
      const k = `${a.day}:${a.shift}`;
      const cov = normalizeCoverage(a.coverageRatio);
      const cur = byShiftSlot.get(k) || { pressCov: 0, nonPressCov: 0, count: 0 };
      cur.count += 1;
      if (isMachineSlot(a.slot)) cur.pressCov = Math.max(cur.pressCov, cov);
      else cur.nonPressCov = Math.max(cur.nonPressCov, cov);
      byShiftSlot.set(k, cur);
    }

    let totalHours = 0;
    let pressHours = 0;
    let nonPressHours = 0;
    const multiSlotKeys: string[] = [];

    for (const [k, info] of byShiftSlot.entries()) {
      const maxCov = Math.max(info.pressCov, info.nonPressCov);
      totalHours += maxCov * 8;
      if (info.pressCov > 0) pressHours += info.pressCov * 8;
      if (info.nonPressCov > 0 && info.pressCov === 0) nonPressHours += info.nonPressCov * 8;
      if (info.count > 1) multiSlotKeys.push(k);
    }

    byStaff[staffId] = {
      staffId,
      totalHours: Math.round(totalHours * 10) / 10,
      pressHours: Math.round(pressHours * 10) / 10,
      nonPressHours: Math.round(nonPressHours * 10) / 10,
      shiftCount: byShiftSlot.size,
      multiSlotKeys,
    };
  }

  return {
    fullPlantCapacity,
    activePlantCapacity,
    totalScheduledRecords,
    plantEfficiencyPct,
    activeEfficiencyPct,
    activeCeilingPct,
    coveredActivePressSlots,
    totalActivePressSlots,
    totalPlantPressSlots,
    machines: machineBreakdowns,
    byDay,
    byStaff,
    staffSlotCounts,
  };
}

/** Clone a source week's assignments with fresh IDs into targetWeekStart. */
export function cloneWeekAssignments(
  source: WeekSchedule | undefined,
  targetWeekStart: string,
): WeekSchedule {
  const normalizedTarget = getMondayIso(targetWeekStart);
  const now = Date.now();
  const assignments: ShiftAssignment[] = (source?.assignments || []).map((a, idx) => ({
    ...a,
    id: `asg-${now}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
  }));
  return {
    weekStart: normalizedTarget,
    assignments,
    weekNote: source?.weekNote || '',
    updatedAt: new Date().toISOString(),
  };
}
