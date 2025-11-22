import { addXp, getProgress } from '../src/services/xp';

test('adding xp increases total', async () => {
  const before = (await getProgress()).xp || 0;
  await addXp(5);
  const after = (await getProgress()).xp || 0;
  expect(after).toBeGreaterThanOrEqual(before + 5);
});
