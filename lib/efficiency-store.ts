import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { readSiteJson, writeSiteJson } from '@/lib/site-storage';
import { getTeamMembers } from '@/lib/team-data';
import {
  createDefaultState,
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

export async function readEfficiencyBoardState(): Promise<EfficiencyBoardState> {
  const team = await getTeamMembers().catch(() => []);
  const fallbackStaff = seedStaffFromTeam(team);
  const raw = await readSiteJson<unknown>(EFFICIENCY_BOARD_STORAGE_PATH, readLocalFallback);
  if (!raw) {
    return createDefaultState(fallbackStaff);
  }
  return sanitizeEfficiencyState(raw, fallbackStaff);
}

export async function writeEfficiencyBoardState(
  input: unknown,
): Promise<EfficiencyBoardState> {
  const team = await getTeamMembers().catch(() => []);
  const fallbackStaff = seedStaffFromTeam(team);
  const next: EfficiencyBoardState = {
    ...sanitizeEfficiencyState(input, fallbackStaff),
    version: 1,
    updatedAt: new Date().toISOString(),
  };

  await writeSiteJson(EFFICIENCY_BOARD_STORAGE_PATH, next, (value) => {
    const file = fallbackPath();
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(value, null, 2));
  });

  return next;
}
