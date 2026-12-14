import assert from 'node:assert/strict';
import {
  DAYS,
  DEFAULT_MACHINES,
  SHIFTS,
  addDaysIso,
  applySchedulePatches,
  applyStaffRolePatches,
  calculateWeekEfficiency,
  cloneWeekAssignments,
  createBaselineWeekSchedule,
  createDefaultState,
  formatStaffRoles,
  formatWeekRange,
  getMondayIso,
  mergeExtraEfficiencyStaff,
  sanitizeEfficiencyState,
  seedStaffFromTeam,
  staffHasRole,
  type MachineConfig,
  type ShiftAssignment,
} from '../lib/efficiency-board.ts';

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`PASS  ${name}`);
  } catch (err) {
    console.error(`FAIL  ${name}`);
    throw err;
  }
}

test('Empty week with default machines (Side 2 offline) gives 0/100 and 75% ceiling', () => {
  const report = calculateWeekEfficiency(DEFAULT_MACHINES, []);
  assert.equal(report.fullPlantCapacity, 8000);
  assert.equal(report.activePlantCapacity, 6000);
  assert.equal(report.totalScheduledRecords, 0);
  assert.equal(report.plantEfficiencyPct, 0);
  assert.equal(report.activeEfficiencyPct, 0);
  assert.equal(report.activeCeilingPct, 75);
  assert.equal(report.totalActivePressSlots, 20);
  assert.equal(report.totalPlantPressSlots, 30);
});

test('Full WarmTone + Finebilt Side 1 (Side 2 offline) = 6,000 recs, 75/100 plant, 100% active', () => {
  const assignments: ShiftAssignment[] = [];
  let idx = 0;
  for (const day of DAYS) {
    for (const shift of SHIFTS) {
      assignments.push({
        id: `a-${idx++}`,
        staffId: shift.key === 'day' ? 'stormy-bumfield' : 'blake-quick',
        day: day.key,
        shift: shift.key,
        slot: 'warmtone',
      });
      assignments.push({
        id: `a-${idx++}`,
        staffId: 'brice-white',
        day: day.key,
        shift: shift.key,
        slot: 'finebilt_1',
      });
    }
  }
  const report = calculateWeekEfficiency(DEFAULT_MACHINES, assignments);
  assert.equal(report.totalScheduledRecords, 6000);
  assert.equal(report.plantEfficiencyPct, 75);
  assert.equal(report.activeEfficiencyPct, 100);
  assert.equal(report.coveredActivePressSlots, 20);
  assert.equal(report.machines[0].scheduledRecords, 4000);
  assert.equal(report.machines[0].contributionToPlantPct, 50);
  assert.equal(report.machines[1].scheduledRecords, 2000);
  assert.equal(report.machines[1].contributionToPlantPct, 25);
  assert.equal(report.machines[2].scheduledRecords, 0);
  assert.equal(report.byDay.mon.scheduledRecords, 1200);
  assert.equal(report.byDay.mon.plantEfficiencyPct, 75);
});

test('All 3 machines online & staffed = 8,000 recs and 100/100', () => {
  const allOnline: MachineConfig[] = DEFAULT_MACHINES.map((m) => ({ ...m, status: 'online' }));
  const assignments: ShiftAssignment[] = [];
  let idx = 0;
  for (const m of allOnline) {
    for (const day of DAYS) {
      for (const shift of SHIFTS) {
        assignments.push({
          id: `a-${idx++}`,
          staffId: `op-${m.id}-${shift.key}`,
          day: day.key,
          shift: shift.key,
          slot: m.id,
        });
      }
    }
  }
  const report = calculateWeekEfficiency(allOnline, assignments);
  assert.equal(report.fullPlantCapacity, 8000);
  assert.equal(report.activePlantCapacity, 8000);
  assert.equal(report.totalScheduledRecords, 8000);
  assert.equal(report.plantEfficiencyPct, 100);
  assert.equal(report.activeEfficiencyPct, 100);
  assert.equal(report.activeCeilingPct, 100);
});

test('Offline machine ignores stale assignments and counts 0 records', () => {
  const assignments: ShiftAssignment[] = [
    { id: '1', staffId: 'stormy', day: 'mon', shift: 'day', slot: 'finebilt_2' },
  ];
  const report = calculateWeekEfficiency(DEFAULT_MACHINES, assignments);
  assert.equal(report.totalScheduledRecords, 0);
  assert.equal(report.plantEfficiencyPct, 0);
});

test('Two operators on the same machine slot cap at 100% machine output (no double pressing)', () => {
  const assignments: ShiftAssignment[] = [
    { id: '1', staffId: 'stormy', day: 'mon', shift: 'day', slot: 'warmtone' },
    { id: '2', staffId: 'blake', day: 'mon', shift: 'day', slot: 'warmtone', note: 'Training' },
  ];
  const report = calculateWeekEfficiency(DEFAULT_MACHINES, assignments);
  assert.equal(report.totalScheduledRecords, 400);
  assert.equal(report.plantEfficiencyPct, 5); // 400 / 8000 = 5%
  assert.equal(report.coveredActivePressSlots, 1);
});

test('Half shift (0.5 coverage) yields 50% of shift records and 4 staff hours', () => {
  const assignments: ShiftAssignment[] = [
    { id: '1', staffId: 'stormy', day: 'mon', shift: 'day', slot: 'warmtone', coverageRatio: 0.5 },
  ];
  const report = calculateWeekEfficiency(DEFAULT_MACHINES, assignments);
  assert.equal(report.totalScheduledRecords, 200);
  assert.equal(report.byStaff.stormy.totalHours, 4);
});

test('Single operator running both Finebilt sides counts both machines output, 8h total, and flags multi-slot', () => {
  const allOnline: MachineConfig[] = DEFAULT_MACHINES.map((m) => ({ ...m, status: 'online' }));
  const assignments: ShiftAssignment[] = [
    { id: '1', staffId: 'stormy', day: 'tue', shift: 'day', slot: 'finebilt_1' },
    { id: '2', staffId: 'stormy', day: 'tue', shift: 'day', slot: 'finebilt_2' },
  ];
  const report = calculateWeekEfficiency(allOnline, assignments);
  assert.equal(report.totalScheduledRecords, 400); // 200 + 200
  assert.equal(report.byStaff.stormy.totalHours, 8); // Not 16h!
  assert.deepEqual(report.byStaff.stormy.multiSlotKeys, ['tue:day']);
  assert.equal(report.staffSlotCounts['stormy:tue:day'], 2);
});

test('Non-press roles (QC / Production) count toward staff hours but not press machine efficiency', () => {
  const assignments: ShiftAssignment[] = [
    { id: '1', staffId: 'sarah-taylor', day: 'mon', shift: 'day', slot: 'qc' },
    { id: '2', staffId: 'patrick-bailey', day: 'mon', shift: 'day', slot: 'production' },
  ];
  const report = calculateWeekEfficiency(DEFAULT_MACHINES, assignments);
  assert.equal(report.totalScheduledRecords, 0);
  assert.equal(report.plantEfficiencyPct, 0);
  assert.equal(report.byStaff['sarah-taylor'].totalHours, 8);
  assert.equal(report.byStaff['sarah-taylor'].nonPressHours, 8);
  assert.equal(report.byStaff['patrick-bailey'].totalHours, 8);
});

test('Monday ISO math & week range formatting handle Sun/Mon/Sat and year boundaries', () => {
  assert.equal(getMondayIso('2026-12-14'), '2026-12-14'); // Mon
  assert.equal(getMondayIso('2026-12-16'), '2026-12-14'); // Wed
  assert.equal(getMondayIso('2026-12-20'), '2026-12-14'); // Sun
  assert.equal(addDaysIso('2026-12-14', 7), '2026-12-21');
  assert.equal(formatWeekRange('2026-12-14'), 'Dec 14 – 18, 2026');
  assert.equal(formatWeekRange('2026-12-28'), 'Dec 28, 2026 – Jan 1, 2027');
});

test('Clone week generates fresh IDs and preserves schedule slots', () => {
  const source = {
    weekStart: '2026-12-14',
    assignments: [
      { id: 'old-1', staffId: 'stormy', day: 'mon' as const, shift: 'day' as const, slot: 'warmtone' as const },
    ],
    weekNote: 'Keep steam steady',
    updatedAt: '2026-12-14T00:00:00Z',
  };
  const cloned = cloneWeekAssignments(source, '2026-12-21');
  assert.equal(cloned.weekStart, '2026-12-21');
  assert.equal(cloned.assignments.length, 1);
  assert.notEqual(cloned.assignments[0].id, 'old-1');
  assert.equal(cloned.assignments[0].staffId, 'stormy');
  assert.equal(cloned.weekNote, 'Keep steam steady');
});

test('Seeding and sanitizing state handles team roles cleanly', () => {
  const seeded = seedStaffFromTeam([
    { id: 'stormy', name: 'Stormy Bumfield', title: 'Press Operator', department: 'Production' },
    { id: 'sarah', name: 'Sarah Taylor', title: 'Quality Control Director', department: 'Quality Control' },
  ]);
  assert.equal(seeded[0].role, 'press');
  assert.equal(seeded[1].role, 'qc');

  const sanitized = sanitizeEfficiencyState({ version: 1, machines: [{ id: 'finebilt_2', status: 'online', weeklyCapacity: 2400 }] }, seeded);
  assert.equal(sanitized.machines.length, 3);
  assert.equal(sanitized.machines[2].status, 'online');
  assert.equal(sanitized.machines[2].weeklyCapacity, 2400);
  assert.equal(sanitized.staff.length, 2);
});

test('Baseline schedule (Blake, Jon, Sarah w/ 1h lunch relief, Pat) computes 2,600 recs, 33/100 plant, 43% active', () => {
  const baseline = createBaselineWeekSchedule('2026-12-14');
  const report = calculateWeekEfficiency(DEFAULT_MACHINES, baseline.assignments);

  assert.equal(report.totalScheduledRecords, 2600);
  assert.equal(report.plantEfficiencyPct, 33); // 2600 / 8000 = 32.5 -> 33
  assert.equal(report.activeEfficiencyPct, 43); // 2600 / 6000 = 43.3 -> 43
  assert.equal(report.coveredActivePressSlots, 8);
  assert.equal(report.machines[0].scheduledRecords, 2000); // WarmTone 5 day shifts
  assert.equal(report.machines[1].scheduledRecords, 600); // Finebilt 1 Mon/Tue/Thu
  assert.equal(report.machines[2].scheduledRecords, 0); // Finebilt 2 offline

  assert.equal(report.byStaff['blake-quick'].totalHours, 32);
  assert.equal(report.byStaff['jon-smith'].totalHours, 32);
  assert.equal(report.byStaff['sarah-taylor'].totalHours, 40); // 1h lunch relief overlaps 8h QC, no double count
  assert.equal(report.byStaff['patrick-bailey'].totalHours, 24);
  assert.equal(report.byStaff['jennifer-dante'].totalHours, 40);
  assert.equal(report.byStaff['august-cullaro'].totalHours, 40);
  assert.equal(report.byStaff['emily'].totalHours, 24);
  assert.deepEqual(report.byStaff['sarah-taylor'].multiSlotKeys.sort(), ['mon:day', 'thu:day', 'tue:day']);

  const merged = mergeExtraEfficiencyStaff([]);
  assert.ok(merged.some((m) => m.id === 'jon-smith' && m.name === 'Jon Smith'));
  assert.ok(merged.some((m) => m.id === 'emily' && m.name === 'Emily'));
});

test('Additive schedule patch adds Jen, August, and Emily onto an existing saved week without overwriting custom edits', () => {
  const existing = createDefaultState(mergeExtraEfficiencyStaff([]));
  existing.seededBaseline = true;
  existing.weeks['2026-12-14'] = {
    weekStart: '2026-12-14',
    assignments: [
      { id: 'custom-stormy', staffId: 'stormy-bumfield', day: 'mon', shift: 'night', slot: 'warmtone' },
    ],
    updatedAt: '2026-12-14T00:00:00Z',
  };
  const patched = applySchedulePatches(existing, '2026-12-14');
  const list = patched.weeks['2026-12-14'].assignments;
  assert.ok(list.some((a) => a.id === 'custom-stormy'));
  assert.equal(list.filter((a) => a.staffId === 'jennifer-dante').length, 5);
  assert.equal(list.filter((a) => a.staffId === 'august-cullaro').length, 5);
  assert.equal(list.filter((a) => a.staffId === 'emily').length, 3);
});

test('Cross-trained roles patch adds Press to Sarah Taylor and preserves manual edits afterward', () => {
  const seeded = mergeExtraEfficiencyStaff(
    seedStaffFromTeam([
      { id: 'sarah-taylor', name: 'Sarah Taylor', title: 'Quality Control Director', department: 'Quality Control' },
      { id: 'brice-white', name: 'Brice White', title: 'Partner', department: 'Press Operations & Shipping' },
    ]),
  );
  const patched = applyStaffRolePatches(createDefaultState(seeded));
  const sarah = patched.staff.find((s) => s.id === 'sarah-taylor')!;
  const jon = patched.staff.find((s) => s.id === 'jon-smith')!;
  const brice = patched.staff.find((s) => s.id === 'brice-white')!;

  assert.equal(staffHasRole(sarah, 'qc'), true);
  assert.equal(staffHasRole(sarah, 'press'), true);
  assert.equal(formatStaffRoles(sarah), 'QC / Press');
  assert.equal(staffHasRole(jon, 'press'), true);
  assert.equal(staffHasRole(jon, 'qc'), true);
  assert.equal(staffHasRole(brice, 'shipping'), true);

  // If a manager later manually removes an extraRole, re-running patch does not re-add it
  const edited = {
    ...patched,
    staff: patched.staff.map((s) => (s.id === 'sarah-taylor' ? { ...s, extraRoles: [] } : s)),
  };
  const afterReload = applyStaffRolePatches(sanitizeEfficiencyState(edited, seeded));
  const sarahAfter = afterReload.staff.find((s) => s.id === 'sarah-taylor')!;
  assert.equal(staffHasRole(sarahAfter, 'press'), false);
});

console.log('\nAll efficiency board tests passed!');
