import { NextRequest, NextResponse } from 'next/server';
import { isAirtableConfigured, updateAirtableJobDashNotes, updateAirtableJobPressOverride } from '@/lib/airtable';
import type { PressMachine } from '@/lib/press-machine';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ job_id: string }> }) {
  try {
    const { job_id } = await params;
    const body = await req.json() as {
      dash_notes?: string;
      press_machine?: PressMachine | null;
      record_ids?: string[];
    };

    if (!isAirtableConfigured()) {
      return NextResponse.json({ error: 'Airtable is not configured for dashboard notes' }, { status: 500 });
    }

    if (body.press_machine !== undefined) {
      const machine = body.press_machine;
      if (machine !== null && machine !== 'finebilt' && machine !== 'warmtone') {
        return NextResponse.json({ error: 'Invalid press_machine value' }, { status: 400 });
      }
      const targetIds = Array.isArray(body.record_ids) && body.record_ids.length
        ? [...new Set(body.record_ids.map(id => String(id).trim()).filter(Boolean))]
        : [job_id];
      const updated = await Promise.all(
        targetIds.map(async id => ({
          job_id: id,
          dash_notes: await updateAirtableJobPressOverride(id, machine),
        })),
      );
      return NextResponse.json({
        ok: true,
        source: 'airtable',
        press_machine: machine,
        updated,
      });
    }

    await updateAirtableJobDashNotes(job_id, body.dash_notes ?? '');
    return NextResponse.json({ ok: true, source: 'airtable', job: { job_id, dash_notes: body.dash_notes ?? '' } });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? 'Unknown error' }, { status: 500 });
  }
}
