# Bharat — Personal Portfolio

An Apple-inspired, zero-build static portfolio engineered for speed, clarity, and effortless hosting on **GitHub Pages**.

## Highlights

- **Apple Pro Dark & Light Modes**: Space Black hero and high-contrast alternating Silver/White sections by default, plus a frosted-glass theme switcher (`Pro Dark` / `Pure Light`) persisted in `localStorage`.
- **Scroll Choreography & Motion**: Kinetic headline reveal, scroll-linked hero parallax, sticky philosophy showcase, animated Bento stat counters, pointer spotlight cards, and an interactive project detail sheet—respecting `prefers-reduced-motion`.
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
