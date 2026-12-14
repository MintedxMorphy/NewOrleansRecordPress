import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { readSiteJson, writeSiteJson } from '@/lib/site-storage';
import { getTeamMembers } from '@/lib/team-data';
import {
  CROSS_TRAINED_ROLES_PATCH,
  JEN_AUGUST_EMILY_PATCH,
  applySchedulePatches,
  applyStaffRolePatches,
  createBaselineWeekSchedule,
  createDefaultState,
  getMondayIso,
  mergeExtraEfficiencyStaff,
  sanitizeEfficiencyState,
  seedStaffFromTeam,
  type EfficiencyBoardState,
} from '@/lib/efficiency-board';

export const EFFICIENCY_BOARD_STORAGE_PATH = 'staff/efficiency-board/state.json';

function fallbackPath() {
  return join(process.cwd(), '.data', 'efficiency-board.json');
}

function readLocalFallback(): unknown {
  try {
    return JSON.parse(readFileSync(fallbackPath(), 'utf8'));
  } catch {
    return null;
  }
}

function withInitialBaseline(
  state: EfficiencyBoardState,
  weekStart: string,
): EfficiencyBoardState {
  const rolePatched = applyStaffRolePatches({
    ...state,
    staff: mergeExtraEfficiencyStaff(state.staff),
  });
  const totalAssignments = Object.values(rolePatched.weeks).reduce(
    (sum, w) => sum + (w.assignments?.length || 0),
    0,
  );
  if (rolePatched.seededBaseline || totalAssignments > 0) {
    return applySchedulePatches(rolePatched, weekStart);
  }
  return {
    ...rolePatched,
    weeks: {
      ...rolePatched.weeks,
      [weekStart]: createBaselineWeekSchedule(weekStart),
    },
    seededBaseline: true,
    appliedPatches: Array.from(
      new Set([...(rolePatched.appliedPatches || []), JEN_AUGUST_EMILY_PATCH]),
    ),
  };
}

export async function readEfficiencyBoardState(): Promise<EfficiencyBoardState> {
  const team = await getTeamMembers().catch(() => []);
  const fallbackStaff = mergeExtraEfficiencyStaff(seedStaffFromTeam(team));
  const raw = await readSiteJson<unknown>(EFFICIENCY_BOARD_STORAGE_PATH, readLocalFallback);
  const currentWeek = getMondayIso();
  if (!raw) {
    return withInitialBaseline(createDefaultState(fallbackStaff), currentWeek);
  }
  return withInitialBaseline(sanitizeEfficiencyState(raw, fallbackStaff), currentWeek);
}

export async function writeEfficiencyBoardState(
  input: unknown,
): Promise<EfficiencyBoardState> {
  const team = await getTeamMembers().catch(() => []);
  const fallbackStaff = mergeExtraEfficiencyStaff(seedStaffFromTeam(team));
  const sanitized = sanitizeEfficiencyState(input, fallbackStaff);
  const appliedPatches = Array.from(
    new Set([
      ...(sanitized.appliedPatches || []),
      CROSS_TRAINED_ROLES_PATCH,
      JEN_AUGUST_EMILY_PATCH,
    ]),
  );
  const next: EfficiencyBoardState = {
    ...sanitized,
    version: 1,
    seededBaseline: true,
    appliedPatches,
    updatedAt: new Date().toISOString(),
  };

  await writeSiteJson(EFFICIENCY_BOARD_STORAGE_PATH, next, (value) => {
    const file = fallbackPath();
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(value, null, 2));
  });

  return next;
}
