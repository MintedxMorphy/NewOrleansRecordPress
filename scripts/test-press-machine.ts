import assert from 'node:assert/strict';
import {
  autoPressMachineForRow,
  effectivePressMachineForRow,
  normalizeBoardStage,
  parsePressQuantity,
  pressOverrideFromNotes,
  stripPressOverrideMarker,
  withPressOverrideMarker,
} from '../lib/press-machine';
import { dedupeBoardJobs } from '../lib/production-board-jobs';

// 1. Quantity parsing
assert.equal(parsePressQuantity('250'), 250);
assert.equal(parsePressQuantity('1,000'), 1000);
assert.equal(parsePressQuantity('300 + overs'), 300);
assert.equal(parsePressQuantity('250 copies'), 250);
assert.equal(parsePressQuantity(''), null);
assert.equal(parsePressQuantity('TBD'), null);
assert.equal(parsePressQuantity('TBC'), null);
assert.equal(parsePressQuantity('0'), null);

// 2. Auto-routing rules
assert.equal(autoPressMachineForRow({ colors: 'Clear w/ Red Splatter', quantity: '1000' }), 'finebilt');
assert.equal(autoPressMachineForRow({ colors: 'Splatter', quantity: '50' }), 'finebilt');
assert.equal(autoPressMachineForRow({ colors: 'Blue Splat', quantity: '' }), 'finebilt');
assert.equal(autoPressMachineForRow({ colors: 'Gold Glitter', quantity: '500' }), 'finebilt');
assert.equal(autoPressMachineForRow({ colors: 'Glittery Clear', quantity: '' }), 'finebilt');

assert.equal(autoPressMachineForRow({ colors: 'Smoke Marble', quantity: '250' }), 'finebilt');
assert.equal(autoPressMachineForRow({ colors: 'Smoke Marble', quantity: '251' }), 'warmtone');
assert.equal(autoPressMachineForRow({ colors: 'Eco-Mix', quantity: '250' }), 'finebilt');
assert.equal(autoPressMachineForRow({ colors: 'Eco-Mix', quantity: '300' }), 'warmtone');
assert.equal(autoPressMachineForRow({ colors: 'Black', quantity: '250' }), 'finebilt');
assert.equal(autoPressMachineForRow({ colors: 'Black', quantity: '251' }), 'warmtone');
assert.equal(autoPressMachineForRow({ colors: 'Black', quantity: '500' }), 'warmtone');
assert.equal(autoPressMachineForRow({ colors: 'Black', quantity: '' }), null);
assert.equal(autoPressMachineForRow({ colors: 'Marble', quantity: 'TBD' }), null);

// 3. Manual overrides & note marker preservation
const originalNotes = '[Run 1/2]\n[Rush Order]\nCustomer wants heavy sleeves';
const withWarmtone = withPressOverrideMarker(originalNotes, 'warmtone');
assert.equal(pressOverrideFromNotes(withWarmtone), 'warmtone');
assert.ok(withWarmtone.includes('[Rush Order]'));
assert.ok(withWarmtone.includes('Customer wants heavy sleeves'));
const cleared = withPressOverrideMarker(withWarmtone, null);
assert.equal(pressOverrideFromNotes(cleared), null);
assert.equal(stripPressOverrideMarker(withWarmtone), originalNotes);

const overridden = effectivePressMachineForRow({
  colors: 'Black',
  quantity: '500',
  dash_notes: '[Press: Finebilt]\nPress on Finebilt per client',
});
assert.equal(overridden.machine, 'finebilt');
assert.equal(overridden.autoMachine, 'warmtone');
assert.equal(overridden.source, 'manual');

// 4. UI column keys safely normalize back to Airtable stage 'press_queue'
assert.equal(normalizeBoardStage('press_queue_finebilt'), 'press_queue');
assert.equal(normalizeBoardStage('press_queue_warmtone'), 'press_queue');

function runDedupe(rows: Array<Record<string, any>>): Array<Record<string, any>> {
  return dedupeBoardJobs(rows);
}

// 5. Same-press multi-variant stays 1 Finebilt card even when summed qty > 250
{
  const cards = runDedupe([
    { airtable_record_id: 'rec1', customer: 'Band A', matrix: 'NORP-101', colors: 'Black', quantity: '100', stage: 'press_queue' },
    { airtable_record_id: 'rec2', customer: 'Band A', matrix: 'NORP-101', colors: 'Red', quantity: '200', stage: 'press_queue' },
  ]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].press_machine, 'finebilt');
  assert.equal(cards[0].quantity, '300');
  assert.equal(cards[0].press_split, undefined);
}

// 6. Mixed multi-variant in Pre-Production stays 1 combined card
{
  const cards = runDedupe([
    { airtable_record_id: 'rec1', customer: 'Band B', matrix: 'NORP-202', colors: 'Splatter', quantity: '500', stage: 'pre_production' },
    { airtable_record_id: 'rec2', customer: 'Band B', matrix: 'NORP-202', colors: 'Black', quantity: '400', stage: 'pre_production' },
  ]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].press_machine, 'both');
  assert.equal(cards[0].stage, 'pre_production');
  assert.equal(cards[0].press_split_eligible, true);
  assert.deepEqual(cards[0].merged_record_ids, ['rec1', 'rec2']);
}

// 7. Mixed multi-variant in Press Queue splits into 2 cards (Finebilt + Warmtone)
{
  const cards = runDedupe([
    { airtable_record_id: 'rec1', customer: 'Band B', matrix: 'NORP-202', colors: 'Splatter', quantity: '500', stage: 'press_queue' },
    { airtable_record_id: 'rec2', customer: 'Band B', matrix: 'NORP-202', colors: 'Black', quantity: '400', stage: 'press_queue' },
  ]);
  assert.equal(cards.length, 2);
  const finebilt = cards.find(c => c.press_machine === 'finebilt');
  const warmtone = cards.find(c => c.press_machine === 'warmtone');
  assert.ok(finebilt && warmtone);
  assert.equal(finebilt.quantity, '500');
  assert.deepEqual(finebilt.merged_record_ids, ['rec1']);
  assert.equal(finebilt.press_split, true);
  assert.equal(warmtone.quantity, '400');
  assert.deepEqual(warmtone.merged_record_ids, ['rec2']);
  assert.equal(warmtone.press_split, true);
}

// 8. 3 variants (2 Finebilt + 1 Warmtone) in Press Queue -> 2 cards, not 3
{
  const cards = runDedupe([
    { airtable_record_id: 'rec1', customer: 'Band C', matrix: 'NORP-303', colors: 'Black', quantity: '100', stage: 'press_queue' },
    { airtable_record_id: 'rec2', customer: 'Band C', matrix: 'NORP-303', colors: 'Clear Glitter', quantity: '300', stage: 'press_queue' },
    { airtable_record_id: 'rec3', customer: 'Band C', matrix: 'NORP-303', colors: 'Red Marble', quantity: '500', stage: 'press_queue' },
  ]);
  assert.equal(cards.length, 2);
  const finebilt = cards.find(c => c.press_machine === 'finebilt')!;
  const warmtone = cards.find(c => c.press_machine === 'warmtone')!;
  assert.equal(finebilt.quantity, '400');
  assert.deepEqual(finebilt.merged_record_ids, ['rec1', 'rec2']);
  assert.equal(warmtone.quantity, '500');
  assert.deepEqual(warmtone.merged_record_ids, ['rec3']);
}

// 9. One half in Now Pressing, other half in Quality Control -> stays split!
{
  const cards = runDedupe([
    { airtable_record_id: 'rec1', customer: 'Band B', matrix: 'NORP-202', colors: 'Splatter', quantity: '500', stage: 'now_pressing' },
    { airtable_record_id: 'rec2', customer: 'Band B', matrix: 'NORP-202', colors: 'Black', quantity: '400', stage: 'quality_control' },
  ]);
  assert.equal(cards.length, 2);
  const finebilt = cards.find(c => c.press_machine === 'finebilt')!;
  const warmtone = cards.find(c => c.press_machine === 'warmtone')!;
  assert.equal(finebilt.stage, 'now_pressing');
  assert.equal(finebilt.press_split_partner_stage, 'quality_control');
  assert.equal(warmtone.stage, 'quality_control');
  assert.equal(warmtone.press_split_partner_stage, 'now_pressing');
}

// 10. Both halves in QC or later (different columns: QC + Sleeving) -> recombines into 1 card in EARLIEST stage (QC)
{
  const cards = runDedupe([
    { airtable_record_id: 'rec1', customer: 'Band B', matrix: 'NORP-202', colors: 'Splatter', quantity: '500', stage: 'quality_control', dashboard_order: '7' },
    { airtable_record_id: 'rec2', customer: 'Band B', matrix: 'NORP-202', colors: 'Black', quantity: '400', stage: 'sleeving', dashboard_order: '2' },
  ]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].stage, 'quality_control');
  assert.equal(cards[0].dashboard_order, '7');
  assert.equal(cards[0].quantity, '900');
  assert.equal(cards[0].press_machine, 'both');
  assert.equal(cards[0].press_recombined, true);
  assert.deepEqual(cards[0].merged_record_ids, ['rec1', 'rec2']);
}

// 11. Both halves in later columns (Sleeving + Assembly) -> recombines in Sleeving
{
  const cards = runDedupe([
    { airtable_record_id: 'rec1', customer: 'Band B', matrix: 'NORP-202', colors: 'Splatter', quantity: '500', stage: 'assembly' },
    { airtable_record_id: 'rec2', customer: 'Band B', matrix: 'NORP-202', colors: 'Black', quantity: '400', stage: 'sleeving' },
  ]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].stage, 'sleeving');
  assert.equal(cards[0].press_recombined, true);
}

// 12. Manual override merges split halves back into one press
{
  const cards = runDedupe([
    { airtable_record_id: 'rec1', customer: 'Band D', matrix: 'NORP-404', colors: 'Black', quantity: '100', stage: 'press_queue', dash_notes: '[Press: Warmtone]' },
    { airtable_record_id: 'rec2', customer: 'Band D', matrix: 'NORP-404', colors: 'Red', quantity: '400', stage: 'press_queue' },
  ]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].press_machine, 'warmtone');
  assert.equal(cards[0].quantity, '500');
}

console.log('All press machine routing, split, recombine, and override tests passed!');
