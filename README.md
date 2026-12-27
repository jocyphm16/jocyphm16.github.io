# Portfolio: Pham Thi Thuy Quynh

Static site: plain HTML, CSS and a little JavaScript, with no build step.

- `index.html`: home page (hero, research, software projects, skills, contact)
- `projects/proctoring.html`: full write-up of the L2CS-Net proctoring study
- `assets/css/site.css`: design tokens (colour, type scale) and all styles
- `assets/js/config.js`: **links and facts that are not confirmed yet.** Anything left `null` stays hidden on the site.
- `assets/img/`: portrait crops (WebP + JPG), favicon, social preview
- `profilee.jpg`: original portrait (not loaded by the site)

## Preview

Open `index.html` in a browser, or run a local server:

    python -m http.server 8000

then go to http://localhost:8000.

## Adding missing information

Edit `assets/js/config.js`, e.g. set `links.linkedin`, `proctoring.year`,
`proctoring.paperUrl` or `proctoring.contributions`. The matching links and
rows appear automatically.
