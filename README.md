# Bharat — Personal Portfolio

An Apple-inspired, zero-build static portfolio engineered for speed, clarity, and effortless hosting on **GitHub Pages**.

## Highlights

- **Editorial Typography & Pro Dark / Light Modes**: Space Grotesk + Instrument Serif + JetBrains Mono pairing, Space Black editorial asymmetric hero with live Paris CET telemetry, and a frosted-glass theme switcher (`Pro Dark` / `Pure Light`) persisted in `localStorage`.
- **Command Palette (`⌘K` / `Ctrl+K`) & Tactile Web Audio**: Keyboard-first navigation palette plus zero-dependency Web Audio micro-SFX (`js/sound-fx.js`) with a navbar mute toggle.
- **Interactive Architecture & Live Telemetry**: Interactive CI/CD pipeline nodes in the sticky Craft card, clickable Vibecoded Labs case-study sheets, live GitHub repository telemetry strip, and ATS-friendly `@media print` resume output.
- **Visual Quality Gate**: Run `python scripts/gate.py` to validate asset links, anti-slop rules, and headless Desktop/Mobile DOM hydration before pushing.
- **Single-File Content Management**: All bio, experience, education, certifications, projects, skills, and links live in [`js/profile-data.js`](./js/profile-data.js).
- **Zero Build Dependencies**: Pure HTML5, modern CSS3, and vanilla JavaScript—works directly over `file://`, Python's `http.server`, or GitHub Pages.

## Updating with Your LinkedIn Profile

1. Open [your LinkedIn profile](https://www.linkedin.com/in/bharatb427/).
2. Click **More → Save to PDF** (or copy your Headline, About, Experience, Education, and Skills sections).
3. Edit [`js/profile-data.js`](./js/profile-data.js) directly—or paste your LinkedIn text/PDF into your chat with Antigravity to populate every section automatically.

## Local Preview

Run a local static server using Python:

```bash
cd portfolio
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
