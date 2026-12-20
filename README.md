# Lakshitha Portfolio — hyperstore

My portfolio website and app store. The website is hosted free on GitHub Pages from this repo.

## Website structure (separate files, easy to find and edit)

- `index.html` — the page structure (header, sections, footer)
- `css/styles.css` — all styles and colours
- `js/app.js` — website logic (search, filters, galleries, copy buttons)
- `content/content.js` — content registry
- `content/apps/` — one file per app post (for example `iron-hero.js`)
- `content/prompts/` — one file per AI prompt
- `content/posts/` — one file per story post
- `images/` — website images (`images/apps/iron-hero/` holds that app's screenshots)
- `apps/iron-hero/` — Iron Hero APK file and install steps

To add a new app, prompt or post: copy a file in the matching `content/` folder, change the text, then add its `<script>` line in `index.html`.

## Downloads

- Iron Hero APK: see the Releases page. The website Download button points to the latest release file.

Made by Lakshitha (HYPER-MODZ).
