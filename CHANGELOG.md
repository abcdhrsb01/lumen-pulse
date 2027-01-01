# Changelog

All notable changes to LUMEN PULSE are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/); versions follow [SemVer](https://semver.org/).

## [1.4.0] — 2027-01-01

### Changed
- New approved launcher and store icon, rebuilt as proper adaptive-icon resources for every Android density

### Fixed
- Stage-clear panel reliably appears after boss death on every stage, including stages 13 and 17 (watchdog; level-up race closed)
- Ending Skip now goes to the run summary, credits and menu instead of resuming gameplay

## [1.3.4] — 2027-01-01

### Fixed
- Android launch on current Samsung / Android 16 devices through a minimal WebView shell and plain fullscreen theme
- Standard Gradle + GitHub Actions build path for APK/AAB artifacts

## [1.3.0] — 2026-12-31

### Added
- 10-second slow-motion ending cinematic: the final monster cracks apart with chain explosions, "THE MONSTER HAS FALLEN", light wave, scrolling credits
- Golden ship form unlock, New Game+ and Endless mode after victory

### Fixed
- Stage-clear overlay no longer covers the final boss death

## [1.2.0] — 2026-12-31

### Added
- Smarter enemies: encirclement, flanking squads, ranged strafing, pulse-dodging, boss escorts
- Continuous spawn director holding 50–60% arena density

### Changed
- Stage pacing rebalanced: 75s (stage 1) to a 180s cap (stage 30)

## [1.1.0] — 2026-12-31

### Added
- Settings toggles: floating scores, sound, vibration, screen shake, light particles
- Stronger final boss with escorts and enrage phase

### Fixed
- Selected ship form now renders in gameplay (was always a circle)

## [1.0.0] — 2026-12-31

### Added
- First release: 30 stages, 4 ship forms, 10 weapons × 8 levels, orbiting side-ships, bilingual EN/FA, fully offline single file
