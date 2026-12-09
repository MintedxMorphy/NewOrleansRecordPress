import assert from 'node:assert/strict';
import {
  evaluateTestPressing,
  isYesValue,
  parseTestPressingCount,
} from '../lib/test-pressings';
import { dedupeBoardJobs } from '../lib/production-board-jobs';

function runDedupe(rows: Array<Record<string, any>>): Array<Record<string, any>> {
  return dedupeBoardJobs(rows);
}

// 1. Yes value parsing (with or without dates)
assert.equal(isYesValue('yes'), true);
assert.equal(isYesValue('YES'), true);
assert.equal(isYesValue('yes 12/4'), true);
assert.equal(isYesValue('Yes - 12/4/26'), true);
assert.equal(isYesValue('12/4 yes'), true);
assert.equal(isYesValue('yes, 12/4'), true);
assert.equal(isYesValue(''), false);
assert.equal(isYesValue('no'), false);
assert.equal(isYesValue('not yet'), false);
assert.equal(isYesValue('N/A'), false);
assert.equal(isYesValue('0'), false);

// 2. Test pressing quantity parsing
assert.equal(parseTestPressingCount('5'), 5);
assert.equal(parseTestPressingCount('10 TPs'), 10);
assert.equal(parseTestPressingCount('1'), 1);
assert.equal(parseTestPressingCount(''), null);
assert.equal(parseTestPressingCount('0'), null);
assert.equal(parseTestPressingCount('no'), null);
assert.equal(parseTestPressingCount('repress'), null);
assert.equal(parseTestPressingCount('TBD'), null);

// 3. Status transitions for press operators
{
  const needs = evaluateTestPressing({
    stage: 'pre_production',
    stampers: 'yes 12/2',
    test_pressings_count: '5',
    test_pressings_sent: '',
    test_pressings_approved: '',
  });
  assert.equal(needs.status, 'needs_pressing');
  assert.equal(needs.count, 5);
  assert.equal(needs.label, 'Press 5 TPs');
}

{
  const singleTp = evaluateTestPressing({
    stage: 'pre_production',
    stampers: 'yes',
    test_pressings_count: '1',
    test_pressings_sent: '',
    test_pressings_approved: '',
  });
  assert.equal(singleTp.status, 'needs_pressing');
  assert.equal(singleTp.label, 'Press 1 TP');
}

{
  // Blank TP count even with Stampers = yes -> repress / no TP needed
  const blankCount = evaluateTestPressing({
    stage: 'pre_production',
    stampers: 'yes',
    test_pressings_count: '',
    test_pressings_sent: '',
    test_pressings_approved: '',
  });
  assert.equal(blankCount.status, 'not_required');
  assert.equal(blankCount.label, '');
}

{
  // Has TP count, but stampers not received yet -> waiting_stampers (not actionable yet)
  const waitingStampers = evaluateTestPressing({
    stage: 'pre_production',
    stampers: '',
    test_pressings_count: '5',
    test_pressings_sent: '',
    test_pressings_approved: '',
  });
  assert.equal(waitingStampers.status, 'waiting_stampers');
}

{
  // Pressed marked yes (not yet sent by Pat) -> pressed (clears Needs TPs!)
  const pressed = evaluateTestPressing({
    stage: 'pre_production',
    stampers: 'yes',
    test_pressings_count: '5',
    test_pressings_pressed: 'yes',
    test_pressings_sent: '',
    test_pressings_approved: '',
  });
  assert.equal(pressed.status, 'pressed');
  assert.equal(pressed.pressed, true);
  assert.equal(pressed.label, 'TPs Pressed');
}

{
  // Sent? marked yes (with or without date), even if pressed = yes -> waiting_approval
  const waiting = evaluateTestPressing({
    stage: 'pre_production',
    stampers: 'yes',
    test_pressings_count: '5',
    test_pressings_pressed: 'yes',
    test_pressings_sent: 'yes 12/5',
    test_pressings_approved: '',
  });
  assert.equal(waiting.status, 'waiting_approval');
  assert.equal(waiting.label, 'TP Waiting Approval');
}

{
  // Approved marked yes -> approved
  const approved = evaluateTestPressing({
    stage: 'press_queue',
    stampers: 'yes',
    test_pressings_count: '5',
    test_pressings_sent: 'yes',
    test_pressings_approved: 'yes 12/8',
  });
  assert.equal(approved.status, 'approved');
  assert.equal(approved.label, 'TP Approved');
}

{
  // Manually dragged to Press Queue without approved? = yes (repress or manual approval)
  // -> cleared from Needs TPs / Waiting Approval
  const dragged = evaluateTestPressing({
    stage: 'press_queue',
    stampers: 'yes',
    test_pressings_count: '5',
    test_pressings_sent: '',
    test_pressings_approved: '',
  });
  assert.equal(dragged.status, 'not_required');
}

// 4. Auto-promotion to Press Queue on approved? = yes (single job)
{
  const cards = runDedupe([
    {
      airtable_record_id: 'rec1',
      customer: 'Band TP',
      matrix: 'NORP-501',
      colors: 'Black',
      quantity: '500',
      stage: 'pre_production',
      stampers: 'yes',
      test_pressings_count: '5',
      test_pressings_sent: 'yes',
      test_pressings_approved: 'yes 12/8',
    },
  ]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].stage, 'press_queue');
  assert.equal(cards[0].press_machine, 'warmtone');
  assert.equal(cards[0].tp_status, 'approved');
}

// 5. Multi-variant job inherits shared TP fields from row 1 in Pre-Production
{
  const cards = runDedupe([
    {
      airtable_record_id: 'rec1',
      customer: 'Band Multi',
      matrix: 'NORP-601',
      colors: 'Splatter',
      quantity: '200',
      stage: 'pre_production',
      stampers: 'yes',
      test_pressings_count: '5',
      test_pressings_sent: '',
      test_pressings_approved: '',
    },
    {
      airtable_record_id: 'rec2',
      customer: 'Band Multi',
      matrix: 'NORP-601',
      colors: 'Black',
      quantity: '400',
      stage: 'pre_production',
      stampers: '',
      test_pressings_count: '',
      test_pressings_sent: '',
      test_pressings_approved: '',
    },
  ]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].stage, 'pre_production');
  assert.equal(cards[0].tp_status, 'needs_pressing');
  assert.equal(cards[0].tp_label, 'Press 5 TPs');
}

// 6. Multi-variant mixed job auto-promotes BOTH halves and splits when row 1 is marked approved
{
  const cards = runDedupe([
    {
      airtable_record_id: 'rec1',
      customer: 'Band Multi',
      matrix: 'NORP-602',
      colors: 'Splatter',
      quantity: '200',
      stage: 'pre_production',
      stampers: 'yes',
      test_pressings_count: '5',
      test_pressings_sent: 'yes',
      test_pressings_approved: 'yes 12/9',
    },
    {
      airtable_record_id: 'rec2',
      customer: 'Band Multi',
      matrix: 'NORP-602',
      colors: 'Black',
      quantity: '400',
      stage: 'pre_production',
      stampers: '',
      test_pressings_count: '',
      test_pressings_sent: '',
      test_pressings_approved: '',
    },
  ]);
  assert.equal(cards.length, 2);
  assert.ok(cards.every(c => c.stage === 'press_queue'));
  assert.ok(cards.every(c => c.tp_status === 'approved'));
  assert.ok(cards.some(c => c.press_machine === 'finebilt'));
  assert.ok(cards.some(c => c.press_machine === 'warmtone'));
}

console.log('All test pressing workflow & auto-promotion tests passed!');
