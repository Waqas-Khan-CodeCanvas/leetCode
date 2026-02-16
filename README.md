# LeetCode Practice

A professional repository to maintain my algorithm & data structure solutions in JavaScript.

## Structure

- `easy/`, `medium/`, `hard/` – problems categorized by difficulty
- Each problem folder contains:
  - `index.js` → Solution
  - `test.js` → Automated test cases
  - `README.md` → Notes, approach, complexity
- `utils/` → Test runner & logging utilities
- `scripts/testAll.js` → Run all tests at once

## Naming Conventions

- Filenames: `{leetcode_id}-{kebab-case-problem-name}/index.js`
- Functions: `camelCase`
- Variables: descriptive & meaningful

## Testing

Use `runTests` helper for structured testing with colored logs.

## Contribution

- Follow folder structure and naming conventions.
- Add problem metadata in `config/problems.json` (optional).
- Add tests for each solution.
