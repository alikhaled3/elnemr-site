# El Nemr Group website

Static site: HTML, CSS and JavaScript. No build step, no server.

## Publish on GitHub Pages

1. Create a new public repository, for example `elnemr`.
2. Upload everything inside this folder, keeping the `img` and `r` folders. `index.html` must sit at the top level of the repository, not inside a subfolder.
3. Settings > Pages > Source: Deploy from a branch > Branch: `main`, folder `/ (root)` > Save.
4. After a minute or two the site opens at `https://USERNAME.github.io/elnemr/`.

## Where to edit

- `data.js`: projects, sizes, prices (`PRICES`) and phone numbers
- `home.js`: home page text, Arabic and English
- `index.html`: page layout and styles
- `core.js`: menu, project screens and 360 rooms
- `tour.js`, `plan.js`: floors and floor plans
- `img/`: pictures, `r/`: 360 room pictures, `film.js`: walk-in clip

## Run locally

`python3 -m http.server` in this folder, then open http://localhost:8000
