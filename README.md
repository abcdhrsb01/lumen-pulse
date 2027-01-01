<p align="center"><img src="assets/icon-512.png" width="168" alt="LUMEN PULSE icon"></p>

# ✨ LUMEN PULSE

### A neon one-thumb arena shooter that lives in a single HTML file.

Hold to charge your ring of light. Release to detonate it. Survive 30 stages of geometric darkness, grow a small fleet of orbiting side-ships, and bring down the final monster — **Dawn Absolute**.

<p align="center">
  <a href="https://abcdhrsb01.github.io/lumen-pulse/"><img src="https://img.shields.io/badge/▶_Play_now-GitHub_Pages-22d3ee?style=for-the-badge" alt="Play now"></a>
  <img src="https://img.shields.io/badge/license-MIT-a78bfa?style=for-the-badge" alt="MIT License">
  <img src="https://img.shields.io/badge/dependencies-zero-34d399?style=for-the-badge" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/offline-100%25-fbbf24?style=for-the-badge" alt="100% offline">
  <a href="https://github.com/abcdhrsb01/lumen-pulse/releases/latest"><img src="https://img.shields.io/badge/version-1.4.0-818cf8?style=for-the-badge" alt="Version 1.4.0"></a>
  <a href="https://github.com/abcdhrsb01/lumen-pulse/releases/latest"><img src="https://img.shields.io/badge/⬇_Android_APK-Download-34d399?style=for-the-badge" alt="Download Android APK"></a>
</p>

<p align="center">
  <img src="docs/screenshots/gameplay.png" width="240" alt="Gameplay">
  <img src="docs/screenshots/final-boss.png" width="240" alt="Final boss">
  <img src="docs/screenshots/ending-cinematic.png" width="240" alt="Ending cinematic">
</p>

---

## 🎮 How to play

| Action | Control |
|---|---|
| **Move** | Press and hold anywhere, then drag — your ship glides toward your thumb |
| **Pulse** | Hold to grow the light ring, release to blast everything inside it |
| **Golden ring** | Release exactly on the golden ring for a perfect pulse and combo multiplier |
| **Weapons** | Fully automatic 360° fire — you focus on movement and timing |

One thumb. No buttons to hunt for. The whole screen is the controller.

## 🌟 Features

- **30 hand-tuned stages**, each with its own theme, enemy roster and a distinct boss — the longest stage caps at ~3 minutes
- **4 playable ship forms** (circle, pentagon, hexagon, octagon), each with a signature weapon plus shared arsenal
- **10 weapons × 8 upgrade levels**, fire-rate and speed upgrades, and power-ups that carry across stages
- **Orbiting side-ships** — red equilateral triangles with a white core, bound to your ship by spring-damper gravity
- **Smart enemies** — encirclement slots, flanking squads, ranged strafing, pulse-dodging, boss escorts that guard their master
- **Spawn director** that keeps the arena at a steady 50–60% density — never a front-loaded burst, never an empty tail
- **A real ending** — a 10-second slow-motion cinematic as the final monster cracks apart, a light wave, run summary, credits, golden ship form, New Game+ and Endless mode
- **Bilingual** — English by default, full Persian (فارسی) with RTL layout
- **Procedural audio** — WebAudio music and effects, zero audio files
- **60 fps on phones** — pooled particles, cached HUD, adaptive quality, capped DPR

## 🛠️ Tech

Everything ships as **one self-contained `index.html`** (~327 KB):

- Vanilla JavaScript + Canvas 2D — **no frameworks, no build step, no external requests**
- Works fully offline; just open the file in any modern browser
- `localStorage` campaign saves, seeded daily challenge, deterministic replay
- Minimal native Android WebView shell with **zero third-party runtime dependencies**

## 🚀 Run it

```bash
# Option 1 — just open it
open index.html

# Option 2 — serve it
python3 -m http.server 8000
# → http://localhost:8000
```

Or play the hosted build: **https://abcdhrsb01.github.io/lumen-pulse/**

## 🗺️ Roadmap

- [x] Android APK/AAB built with a standard Gradle project and GitHub Actions
- [ ] Cafe Bazaar release
- [ ] More stages, bosses and ship forms
- [ ] Optional rewarded ads + remove-ads purchase

## 🤝 Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## 📜 License

[MIT](LICENSE) © 2026 HRSB

---

<p align="center"><b>A game by HRSB with the help of Muse</b><br><i>…or was it Muse with the help of HRSB?</i></p>

---

## 📱 Android app

The Android edition (`com.hrsb.lumenpulse`) is portrait, fully offline and does
not request the INTERNET permission. It uses the **release variant**, where
stages unlock through progression instead of the web build's all-open stage
select. The native shell is intentionally minimal: a standard Gradle Android
project, a plain WebView activity and no third-party runtime dependencies.

Download the signed APK from the
[latest GitHub Release](https://github.com/abcdhrsb01/lumen-pulse/releases/latest),
or build it locally:

```bash
node scripts/prepare-release.mjs
mkdir -p android/app/src/main/assets/public
cp www/index.html android/app/src/main/assets/public/index.html
cd android
./gradlew assembleDebug
./gradlew assembleRelease bundleRelease
```

GitHub Actions (`.github/workflows/android.yml`) runs the same Gradle build on
JDK 17 and uploads the debug APK, release APK and release AAB as artifacts.
Release signing is documented in [`docs/signing-fa.md`](docs/signing-fa.md);
the keystore and passwords are never committed. The Cafe Bazaar listing pack
is in [`docs/cafe-bazaar-fa.md`](docs/cafe-bazaar-fa.md).
