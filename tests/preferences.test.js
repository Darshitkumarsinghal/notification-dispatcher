const { getUserPreferences } = require('../src/preferences');

test('returns default preferences for unknown user', () => {
  const p = getUserPreferences('unknown');
  expect(p).toHaveProperty('enabled');
  expect(p).toHaveProperty('channels');
});

test('user-3 is disabled', () => {
  const p = getUserPreferences('user-3');
  expect(p.enabled).toBe(false);
});
