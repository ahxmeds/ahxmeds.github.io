# Shadab Ahamed — personal website

A responsive academic website inspired by the profile-and-research layout of https://riccardodelutio.github.io/. Built with plain HTML, CSS, and JavaScript; no build step or dependencies.

## Preview

Run `python3 -m http.server 8000` in this directory, then open http://localhost:8000.

## Edit

- `index.html`: biography, research, experience, and contact links.
- `styles.css`: layout, colors, and responsive styles.
- `script.js`: research filters, theme preference, and navigation state.
- The portrait uses the public GitHub avatar with an initials fallback. Replace the image URL with a local image in `assets/` to use a preferred portrait.
- `assets/Shadab_Ahamed_CV.pdf`: downloadable CV supplied by Shadab; replace this file to update it.

The supplied CV provides additional research, career, education, teaching, and service details. Content was also adapted from https://github.com/ahxmeds and the linked project READMEs. Selected papers are not a complete publication list. Publication illustrations are original conceptual graphics, not paper figures.

## Publish to GitHub Pages

For the address `https://ahxmeds.github.io/`, use a repository named `ahxmeds.github.io`. Push these files, then in repository **Settings → Pages**, select **Deploy from a branch**, the branch containing the site, and **/ (root)**. The site also works under a project repository path because asset links are relative.

Nothing has been published automatically.
