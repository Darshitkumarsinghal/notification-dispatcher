const { retry } = require('../src/retry');

jest.setTimeout(10000);

test('succeeds without retry', async () => {
  let ran = false;
  const res = await retry(async () => { ran = true; return 'ok'; }, { retries: 2, baseDelay: 10 });
  expect(ran).toBe(true);
  expect(res).toBe('ok');
});

test('retries then succeeds', async () => {
  let calls = 0;
  const res = await retry(async () => {
    calls += 1;
    if (calls < 2) throw new Error('fail');
    return 'ok';
  }, { retries: 3, baseDelay: 10 });
  expect(res).toBe('ok');
  expect(calls).toBe(2);
});

test('exhausts retries and throws', async () => {
  await expect(retry(async () => { throw new Error('bad'); }, { retries: 1, baseDelay: 5 })).rejects.toThrow('bad');
});
