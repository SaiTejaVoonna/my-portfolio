# Sai Teja Voonna — Portfolio

A responsive portfolio with an app-launcher layout on mobile, project previews on desktop, and a unified project explorer.

Live: https://saitejavoonna.github.io/my-portfolio/

## Features

- Four live projects: Stash, PDF Scanner, Classic Games, Mascot for Agents.
- One Projects collection. Each native dialog has Overview, Try it, and Behind the build tabs.
- Real apps load inside Try it; switching away or closing removes the iframe.
- Verified stacks, contribution, implementation decisions, and limitations are grouped behind the build.
- Tools / Play filters, persistent light and dark themes, reduced-motion support.
- Mobile section navigation, GitHub and LinkedIn links. No resume.

## Run and deploy

Run `python -m http.server 8080` from this directory. GitHub Pages serves `main` from `/ (root)`; no dependency installation or build is required.

## Edit

`index.html` holds the main page. `style.css` contains both themes and responsive layouts. Project descriptions and detail content live in the `projects` array in `script.js`.

Update asset query versions in `index.html` when changing CSS or JavaScript to avoid stale cached assets.

## Sources

Stacks were verified against each project's README and relevant package/configuration files. Product screenshots and mascot images are served from the original public repositories. The Stash illustration uses sample content. Community mascot artwork is independent of OpenAI and Anthropic; consult the source project's asset usage terms.

Typography: Manrope from Google Fonts. Utility icons are inline SVG.
