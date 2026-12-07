# Miguel Jesús — Public Sector Transformation & Data Strategy

Professional portfolio connecting public administration, digital transformation, and evidence-driven decision-making. A static GitHub Pages site built with HTML, CSS, JavaScript and SVG.

## Publish the update

1. Back up the current repository (or create a preview branch).
2. Replace `index.html`, `styles.css` and `main.js` in the publishing root with these files.
3. Copy `assets/resume-2026-es.pdf` and `assets/favicon.svg` into the existing `assets/` directory. **Do not delete the existing assets directory.** The supplied résumé contains contact details; review it before making it public.
4. Keep the existing `assets/me.jpg` and `assets/medium-01.png`, `medium-02.png`, `medium-03.png`. They were not part of the supplied files and are not included in this archive. The site has fallbacks for missing images.
5. Commit changes and verify your GitHub Pages deployment. No build step or package installation is required.

## Local preview

```sh
python -m http.server 8080
```

Open http://localhost:8080/ from the project directory. Embedded YouTube videos and Google Fonts require internet access; their availability depends on external providers.

## Design and implementation

- A narrative-led hero with an original SVG diagram of three complementary domains.
- Selected work: CFE, OECE procurement dashboard, Judicial Innovation Lab, and Datos Incorruptibles. Conceptual CFE/OECE illustrations are not actual system screenshots.
- Research and writing, expandable career history, education and technical toolkit.
- Mobile navigation, responsive layouts, keyboard-accessible controls and reduced-motion support.
- The diagram replaces Vanta/WebGL; no third-party JavaScript dependencies are required.

Visual inspiration: [Brittany Chiang v4](https://github.com/bchiang7/v4) (MIT). Existing social profiles, project videos and media paths are retained; the generic Twitter link was removed because no personal profile was specified.
