import { NextRequest, NextResponse } from 'next/server';
import {
  readEfficiencyBoardState,
  writeEfficiencyBoardState,
} from '@/lib/efficiency-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const state = await readEfficiencyBoardState();
    return NextResponse.json(
      { ok: true, state },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load efficiency board';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const payload =
    body && typeof body === 'object' && 'state' in (body as Record<string, unknown>)
      ? (body as Record<string, unknown>).state
      : body;

  if (!payload || typeof payload !== 'object') {
    return NextResponse.json({ ok: false, error: 'Missing state payload' }, { status: 400 });
  }

  try {
    const state = await writeEfficiencyBoardState(payload);
    return NextResponse.json(
      { ok: true, state },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to save efficiency board';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
