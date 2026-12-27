import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeParallaxOffset,
  detectSwipeDirection,
  filterItemsByGroup,
  isContactFormValid,
  nextSlideIndex,
  prevSlideIndex,
  validateContactForm,
} from './portfolio';

test('carousel navigation wraps cleanly in both directions', () => {
  assert.equal(nextSlideIndex(0, 4), 1);
  assert.equal(nextSlideIndex(3, 4), 0);
  assert.equal(prevSlideIndex(0, 4), 3);
  assert.equal(prevSlideIndex(2, 4), 1);
  assert.equal(nextSlideIndex(0, 0), 0);
  assert.equal(prevSlideIndex(0, 0), 0);
});

test('parallax offset clamps safely at zero and maxOffset', () => {
  assert.equal(computeParallaxOffset(-50), 0);
  assert.equal(computeParallaxOffset(0), 0);
  assert.equal(computeParallaxOffset(250, 0.08, 42), 20);
  assert.equal(computeParallaxOffset(1200, 0.08, 42), 42);
});

test('swipe detection respects threshold direction', () => {
  assert.equal(detectSwipeDirection(200, 120), 'next');
  assert.equal(detectSwipeDirection(100, 190), 'prev');
  assert.equal(detectSwipeDirection(100, 130), null);
});

test('filterItemsByGroup filters matching items and returns all for All', () => {
  const sample = [
    { id: '1', filterGroup: 'AI & ML' },
    { id: '2', filterGroup: 'Student Tools' },
    { id: '3', filterGroup: 'AI & ML' },
  ];
  assert.equal(filterItemsByGroup(sample, 'All').length, 3);
  assert.deepEqual(
    filterItemsByGroup(sample, 'AI & ML').map((item) => item.id),
    ['1', '3']
  );
  assert.deepEqual(
    filterItemsByGroup(sample, 'Community').map((item) => item.id),
    []
  );
});

test('validateContactForm enforces name, email, and message rules', () => {
  const emptyErrors = validateContactForm({ name: ' ', email: '', message: 'short' });
  assert.equal(isContactFormValid(emptyErrors), false);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Asha Rao',
    email: 'not-an-email',
    message: 'Interested in collaborating on an AI project.',
  });
  assert.equal(isContactFormValid(badEmailErrors), false);
  assert.equal(badEmailErrors.name, undefined);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.message, undefined);

  const validErrors = validateContactForm({
    name: 'Asha Rao',
    email: 'asha@example.com',
    message: 'Would love to connect about a summer ML internship.',
  });
  assert.equal(isContactFormValid(validErrors), true);
});
