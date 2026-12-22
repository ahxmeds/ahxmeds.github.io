# Shadab Ahamed — personal website

A responsive academic website matching the typography, dark charcoal and blue palette, and section layout of https://riccardodelutio.github.io/. Built with plain HTML, CSS, and JavaScript; no build step or dependencies.

## Preview

Run `python3 -m http.server 8000` in this directory, then open http://localhost:8000.

## Edit

- `index.html`: biography, research, experience, and contact links.
- `styles.css`: layout, colors, and responsive styles.
- `script.js`: publication category tabs, theme preference, website search, and navigation state.
- The portrait uses the public GitHub avatar with an initials fallback. Replace the image URL with a local image in `assets/` to use a preferred portrait.

The supplied CV provides additional research, career, education, teaching, and service details. Content was also adapted from https://github.com/ahxmeds and the linked project READMEs. Selected papers are not a complete publication list. Social icons are inline SVGs. The mountain background is intentionally omitted.

## Publish to GitHub Pages

For the address `https://ahxmeds.github.io/`, use a repository named `ahxmeds.github.io`. Push these files, then in repository **Settings → Pages**, select **Deploy from a branch**, the branch containing the site, and **/ (root)**. The site also works under a project repository path because asset links are relative.

The website is published at https://ahxmeds.github.io/.

Paper thumbnails use a 3:2 frame, preserving source proportions. The supplied replacement diagrams are saved at 1200 × 800 pixels and desktop thumbnails display at 400 × 267 pixels. Sources are recorded in `assets/publications/SOURCES.md`. Papers can belong to several categories.

Publication source buttons distinguish the published Journal (or Proceedings/Chapter) from its arXiv preprint, where available. Both AutoPET entries and the HECKTOR chapter use citation-only rows without thumbnails.

The supplied CV is not distributed with the published website. The separate Contact section and CV download controls have been removed.

Every displayed publication thumbnail uses a fitted SVG viewport over the original image and a short method or project label inside the same 3:2 frame. Original paper pixels and figure content are preserved.

Experience and Education entries display institution logos beside the role or degree. Logo sources are documented in `assets/institutions/SOURCES.md`.
