# CHANGELOG

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## Changelog Categories

- `BREAKING` for breaking changes.
- `Added` for new features.
- `Changed` for changes in existing functionality.
- `Deprecated` for soon-to-be removed features.
- `Removed` for now removed features.
- `Fixed` for any bug fixes.
- `Security` in case of vulnerabilities.

---
## [Unreleased]

### Changed
- [#1](https://github.com/itw-creative-works/automately/issues/1) - The README says what the package does today: every example uses calls it has, and it says that finding an image on the screen needs a finder of your own.

## [1.0.7] - 2026-12-28

### Changed
- (no issue) - Built with `prepare-package` 2. What the package does is unchanged.

### Removed
- (no issue) - The install counter `itwcw-package-analytics` is gone from the dependencies.

## [1.0.6] - 2026-12-28

### Security
- (no issue) - An install no longer brings `cmake-js`, a build tool, and with it `request`, `form-data` and the old `tar`, the packages with the critical security warnings. What the package does is unchanged.
