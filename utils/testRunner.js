//   # Automated testing helpetimport { log } from './logger.js';

export const runTests = (fn, tests) => {
  tests.forEach(({ input, expected }, idx) => {
    const result = fn(...input);
    const pass = JSON.stringify(result) === JSON.stringify(expected);
    pass
      ? log.success(`Test ${idx + 1} passed | Result: ${JSON.stringify(result)}`)
      : log.error(`Test ${idx + 1} failed | Expected: ${JSON.stringify(expected)}, Got: ${JSON.stringify(result)}`);
  });
};
