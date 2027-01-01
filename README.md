# Xiaomi Redmi 9A Linux — GitHub Pages

[![GitHub Pages](https://img.shields.io/badge/Site-GitHub_Pages-1F883D?style=flat-square&logo=github)](https://xiaomi-redmi-9a-linux.github.io/)
[![Alpine Linux](https://img.shields.io/badge/OS-Alpine_Linux_aarch64-0D597F?style=flat-square&logo=alpinelinux&logoColor=white)](https://alpinelinux.org/)
[![Sxmo](https://img.shields.io/badge/UI-Sxmo_(Sway_Wayland)-1793D1?style=flat-square)](https://sxmo.org/)
[![Kernel](https://img.shields.io/badge/Kernel-Linux_4.19-FCC624?style=flat-square&logo=linux&logoColor=black)](https://github.com/xiaomi-redmi-9a-linux/kernel_xiaomi_blossom_linux)

The organization website for [**xiaomi-redmi-9a-linux**](https://github.com/xiaomi-redmi-9a-linux), live at **https://xiaomi-redmi-9a-linux.github.io/**.

It presents the bare-metal native GNU/Linux port for the **Xiaomi Redmi 9A** (`dandelion` / `blossom`, MediaTek Helio G25 / MT6765): Alpine Linux (`aarch64`, `musl`) + Sxmo (Sway Wayland), booting safely from an external MicroSD card.

## What's on the page

* **Hero & badges** — project summary and core technologies
* **Overview** — non-destructive MicroSD boot, Wayland + PowerVR GE8320 GPU, native daemons, and in-kernel power management
* **Hardware support matrix** — all 17 subsystems with a live client-side filter
* **Screenshots** — live 720 &times; 1600 device captures (Sxmo desktop, `fastfetch` in `foot`, touch menu)
* **Repositories** — links to the kernel, rootfs/userspace, `libhybris`, and `gst-droid` repos
* **Documentation hub** — grouped links to all 26 subsystem guides in `xiaomi-redmi-9a-linux/docs/` (source of truth stays on GitHub)
* **Custom daemons & tools** — native Rust/C/GDBus stack from `xiaomi-redmi-9a-linux/src/`
* **Quick Start** — build the rootfs, build `boot-linux.img`, boot via `fastboot`, with copyable commands
* **Safety notice** — internal eMMC (`/dev/mmcblk0*`) is never touched
* **Contributing & credits** — hardware test reports, docs, and Antigravity collaboration note
* **License** — component licenses (kernel GPL-2.0, Sxmo configs AGPL-3.0 / MIT)

Content mirrors [`.github/README.md`](https://github.com/xiaomi-redmi-9a-linux/.github/blob/main/README.md) (the organization profile).

## Repository layout

```text
index.html                Single-page landing page (semantic HTML, JSON-LD, OG/Twitter meta)
assets/styles.css         Responsive dark theme, no external fonts or CDN assets
assets/site.js            Progressive-enhancement JS: mobile nav, hardware filter, copy buttons
assets/og-image.png       1200 × 630 social preview card
assets/sxmo-desktop.png   Sxmo desktop capture (720 × 1600)
assets/sxmo-fastfetch.png Alpine aarch64 / Linux 4.19 system info in `foot`
assets/sxmo-menu.png      Touch-friendly Wofi application menu
robots.txt                Crawler directives + sitemap reference
sitemap.xml               Canonical URL for search engines
.nojekyll                 Disables Jekyll processing on GitHub Pages
README.md                 This file

Screenshots were captured live over SSH from a Redmi 9A using `grim` on the Sway Wayland session.
```

Plain HTML/CSS/JS — no build step, no dependencies, and no Jekyll required.

## Preview locally

```bash
cd xiaomi-redmi-9a-linux.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Updating the site

1. Edit `index.html` for content, `assets/styles.css` for styling, or `assets/site.js` for interactions.
2. When hardware support, repositories, daemons, or quick-start commands change in [`xiaomi-redmi-9a-linux/.github`](https://github.com/xiaomi-redmi-9a-linux/.github), update the matching section here to keep the profile and site in sync.
3. To replace or add device screenshots, place image files under `assets/` and reference them from the `#screenshots` gallery in `index.html` with relative paths.
4. Check that internal `#anchor` links, local asset paths, and the hardware row count stay accurate before committing.

## SEO & metadata

The page includes a canonical URL, descriptive `<title>`/`<meta name="description">`, Open Graph and Twitter Card tags pointing at `assets/og-image.png`, JSON-LD structured data (`Organization`, `WebSite`, `SoftwareApplication`), `robots.txt`, `sitemap.xml`, semantic single-`<h1>` heading hierarchy, and descriptive `alt` text on all screenshots. Update `og-image.png` if the branding or tagline changes.

## Publishing

This repository is published by GitHub Pages from the **`main`** branch, **root** directory (the default for `<organization>.github.io` repositories). Configure or verify this under **Settings → Pages → Build and deployment**; changes pushed to `main` go live at https://xiaomi-redmi-9a-linux.github.io/ within a minute.
