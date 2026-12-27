import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SPOTS,
  calculateBudgetRange,
  formatInr,
  getLocalizedSpot,
  handleTagScan,
} from './scanner';
import {
  ABOUT_CONTENT,
  BUDGET_COMPONENTS,
  FUTURE_SCOPE_ITEMS,
  LITERATURE_SURVEY,
  METHODOLOGY_STEPS,
  PROGRESS_REVIEWS,
  PROJECT_META,
  SYNOPSIS_REFERENCES,
  TEAM_MEMBERS,
} from '../data/project';

test('handleTagScan resolves valid Pune tag IDs case-insensitively with trimming', () => {
  const result = handleTagScan('  vg-pn-001 ');
  assert.equal(result.valid, true);
  if (result.valid) {
    assert.equal(result.normalizedTagId, 'VG-PN-001');
    assert.equal(result.spot.locales.en.name, 'Shaniwar Wada');
    assert.equal(result.nextSpot?.tagId, 'VG-PN-002');
  }
});

test('handleTagScan returns clear error for unknown tag ID', () => {
  const result = handleTagScan('INVALID-999');
  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.equal(result.reason, 'UNKNOWN_TAG');
    assert.equal(result.normalizedTagId, 'INVALID-999');
    assert.match(result.message, /Unrecognized RFID tag/i);
  }
});

test('handleTagScan rejects empty or whitespace-only input', () => {
  const result = handleTagScan('   ');
  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.equal(result.reason, 'EMPTY_INPUT');
  }
});

test('all 5 sample spots contain valid nextSpot links and EN/HI/MR copy', () => {
  assert.equal(SPOTS.length, 5);
  const ids = new Set(SPOTS.map((spot) => spot.tagId));

  for (const spot of SPOTS) {
    assert.equal(ids.has(spot.nextSpotId), true, `Missing nextSpotId ${spot.nextSpotId}`);
    assert.match(spot.sampleNotice, /to be verified/i);

    for (const lang of ['en', 'hi', 'mr'] as const) {
      const content = getLocalizedSpot(spot, lang);
      assert.ok(content.name.trim().length > 0, `Empty ${lang} name for ${spot.tagId}`);
      assert.ok(content.shortDescription.trim().length > 20);
      assert.ok(content.directionsToNext.trim().length > 10);
      assert.ok(content.narrationText.trim().length > 15);
    }
  }
});

test('estimated budget components from FF No. 180 sum cleanly to Rs 1,300 - Rs 4,400', () => {
  assert.equal(BUDGET_COMPONENTS.length, 7);
  const totals = calculateBudgetRange(BUDGET_COMPONENTS);
  assert.equal(totals.lowTotal, 1300);
  assert.equal(totals.highTotal, 4400);
  assert.equal(formatInr(totals.lowTotal), '₹1,300');
  assert.equal(formatInr(totals.highTotal), '₹4,400');
});

test('future scope items are all explicitly marked Planned', () => {
  assert.equal(FUTURE_SCOPE_ITEMS.length, 6);
  for (const item of FUTURE_SCOPE_ITEMS) {
    assert.equal(item.status, 'Planned');
  }
});

test('FF No. 180 sections match expected counts and stay privacy-safe', () => {
  assert.equal(TEAM_MEMBERS.length, 5);
  assert.equal(ABOUT_CONTENT.objectives.length, 5);
  assert.equal(ABOUT_CONTENT.researchGap.points.length, 3);
  assert.equal(LITERATURE_SURVEY.length, 5);
  assert.equal(SYNOPSIS_REFERENCES.length, 4);
  assert.equal(METHODOLOGY_STEPS.length, 6);
  assert.equal(PROGRESS_REVIEWS.length, 2);

  // Exclude DOI strings before checking long numeric sequences like registration/phone numbers.
  const sanitized = JSON.stringify({
    PROJECT_META,
    TEAM_MEMBERS,
    ABOUT_CONTENT,
    LITERATURE_SURVEY,
    METHODOLOGY_STEPS,
    PROGRESS_REVIEWS,
  });
  assert.equal(/@/.test(sanitized), false);
  assert.equal(/\d{6,}/.test(sanitized), false);
  assert.equal(/vit\.edu/i.test(sanitized), false);
});
