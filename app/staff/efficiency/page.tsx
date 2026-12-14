import { StaffNav } from '@/components/staff-nav';
import { readEfficiencyBoardState } from '@/lib/efficiency-store';
import { getMondayIso } from '@/lib/efficiency-board';
import { EfficiencyBoardClient } from './EfficiencyBoardClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Efficiency Board — NORP Staff',
  description: 'Press room machine matrix, 1–100 plant efficiency bar, and weekly staff schedule.',
};

export default async function EfficiencyBoardPage() {
  const initialState = await readEfficiencyBoardState();
  const initialWeekStart = getMondayIso();

  return (
    <div style={{ background: '#0d0f12', minHeight: '100vh', color: '#edeae2' }}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&family=Space+Mono:wght@400;700&display=swap"
      />
      <StaffNav activeHref="/staff/efficiency" />
      <EfficiencyBoardClient
        initialState={initialState}
        initialWeekStart={initialWeekStart}
      />
    </div>
  );
}
