# xiaomi-redmi-9a-linux.github.io

Static GitHub Pages site for the [`xiaomi-redmi-9a-linux`](https://github.com/xiaomi-redmi-9a-linux) organization, serving at **https://xiaomi-redmi-9a-linux.github.io/**.

Built with plain HTML, CSS, and vanilla JavaScript — no build step, no external assets, no Jekyll required. Content mirrors `.github/README.md` (the organization profile).

## Layout

```text
index.html          Single-page landing (hero, overview, hardware matrix, repos, daemons, quick start)
assets/styles.css   Responsive dark theme
assets/site.js      Mobile nav, hardware filter, copy buttons
.nojekyll           Disables Jekyll processing
```

## Publish

1. Create a public repository named `xiaomi-redmi-9a-linux.github.io` under the `xiaomi-redmi-9a-linux` organization on GitHub.
2. From this directory:
   ```bash
   git init -b main
   git add .
   git commit -m "Add organization GitHub Pages site"
   git remote add origin https://github.com/xiaomi-redmi-9a-linux/xiaomi-redmi-9a-linux.github.io.git
   git push -u origin main
   ```
3. In the new repository's **Settings → Pages**, confirm the source is **Deploy from a branch → main / (root)** (this is the default for `<org>.github.io` repositories). The site should appear at https://xiaomi-redmi-9a-linux.github.io/ within a minute.

## Updating content

Keep the site in sync with `.github/README.md` (and `.github/profile/README.md`) when hardware support, repositories, or quick-start commands change. To add device screenshots later, place them under `assets/` and reference them from `index.html`.
