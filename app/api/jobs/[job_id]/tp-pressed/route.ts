import { NextRequest, NextResponse } from 'next/server';
import { isAirtableConfigured, updateAirtableJobTestPressingsPressed } from '@/lib/airtable';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ job_id: string }> }) {
  try {
    const { job_id } = await params;
    const body = await req.json() as {
      pressed?: boolean;
      record_ids?: string[];
    };

    if (typeof body.pressed !== 'boolean') {
      return NextResponse.json({ error: 'pressed must be true or false' }, { status: 400 });
    }

    if (!isAirtableConfigured()) {
      return NextResponse.json({ error: 'Airtable is not configured' }, { status: 500 });
    }

    const targetIds = Array.isArray(body.record_ids) && body.record_ids.length
      ? [...new Set(body.record_ids.map(id => String(id).trim()).filter(Boolean))]
      : [job_id];

    const updated = await Promise.all(
      targetIds.map(async id => ({
        job_id: id,
        ...(await updateAirtableJobTestPressingsPressed(id, body.pressed as boolean)),
      })),
    );

    return NextResponse.json({
      ok: true,
      source: 'airtable',
      pressed: body.pressed,
      test_pressings_pressed: body.pressed ? 'yes' : '',
      updated,
    });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? 'Unknown error' }, { status: 500 });
  }
}
