# trim-words changelog

## 2.1.1 - Dec 29, 2026

### Maintenance

- Requires `trim-php` 2.1.0 or newer.
- CI, releases (npm trusted publishing), Dependabot and community files now come from `trunkcode/npm-package-tools`.

## 2.1.0 - Dec 29, 2026

### Fix

- Words no longer run together when block tags or line breaks sit between them, for example `<p>one</p><p>two</p>`.
- Non-breaking and other Unicode spaces now separate words.
- `numWords` that is zero, negative or not a number falls back to the default of 55.
- Missing text returns an empty string, and numbers are converted to text, instead of throwing an error.
- TypeScript: `numWords` and `more` are optional, as documented.

### Maintenance

- Updated the development tools (ESLint 10, TypeScript 5.9, tsd 0.33), moved the tests to Node.js's built-in test runner and removed the old Travis CI and AppVeyor setup.
- Package details now point to TrunkCode.

## 2.0.0 - Apr 30, 2021

### Enhancement

- Migrated from `JS` to `TS`
- Strip `style` and `script` content with tags

## 1.2.1 - Nov 01, 2019

### Fix

- Removed test and other unused files from npm.

## 1.1.0 - Oct 26, 2019

### Fix

- Removing stripTags, trim functions and adding trim-php as a dependency.

## 1.0.0 - Oct 25, 2019

- Initial Release
