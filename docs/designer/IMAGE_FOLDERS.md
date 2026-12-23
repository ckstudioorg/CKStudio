# Where images go

Use `DESIGNER_IMAGE_REQUIREMENTS.md` (in this folder) for image sizes, formats and file names.
Everything inside `public/` is published on the live website, so keep notes and working files out of it.

```text
public/
├── favicon-32.png, favicon-48.png
├── fonts/             the website's fonts
├── videos/            hero video files (none at the moment)
└── images/
    ├── branding/      logo, app icons, og-image.jpg (link-preview image)
    ├── blog/
    │   ├── covers/    article cover drawings (made by `npm run cover-images`)
    │   └── share/     article link-preview images (made by `npm run share-images`)
    ├── about/         ai-film-production.webp (when supplied)
    ├── portfolio/
    │   └── works/     portfolio thumbnails (when supplied)
    └── clients/       partner logos (when supplied)
```

Folders marked "when supplied" are created when their first file arrives.

- Portfolio thumbnails: official thumbnails or poster frames, 1280 x 720 px, `webp` preferred, `jpg` accepted.
- An article's own photo goes straight in `images/blog/` and replaces its cover drawing.
- Keep images optimized for the web and use lowercase, hyphenated file names. Prefer `webp` for photos, `svg` for logos, and transparent `png` only when an SVG is not available.
