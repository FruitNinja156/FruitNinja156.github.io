# fruitninja156.github.io

Personal site of Firew Fireyhun. Plain HTML, CSS and JavaScript, no build step.

- `index.html`: the page and its styles (including the print-as-CV layout)
- `app.js`: page behaviour (diagram, game, animation, header)
- `intro.js`: decides whether to play the opening animation
- `data.js`: all the content (jobs, certifications, diagram, skills). Edit this to update the site.
- `logos/`: company logos
- `cv.pdf`: the downloadable CV

Weather comes from the free Open-Meteo API.

When you edit `data.js` or `app.js`, bump the `?v=` number where `index.html` loads them so browsers fetch the new copy.

Other files: `404.html` (missing pages), `og.png` (link preview image), `robots.txt` and `sitemap.xml`.

Everything is self-hosted: the Hanken Grotesk font (in `fonts/`, SIL Open Font License) and all logos (in `logos/`). The only outside request is the weather from Open-Meteo.
