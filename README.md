<div align="center">

# STATO OS: Interactive Portfolio

**My developer portfolio, built as a desktop operating system in the browser.**

[**Open it live →**](https://stato10.github.io/portfolio/)

![STATO OS desktop](docs/preview.jpg)

</div>

## What it is

Visitors land on a colorful, macOS-inspired desktop. Every part of the portfolio is an app: open the **Projects** folder, read the **Resume**, type commands in the **Terminal** or send a message from **Contact**. On phones, the desktop becomes a mobile shell with the same content.

## Highlights

- **Window manager.** Draggable windows with focus, minimize and maximize, a dock, a menu bar and a task switcher, all driven by a single app state store.
- **Spotlight search.** Ctrl/⌘ + K finds any project, app or page.
- **Terminal app.** A small command parser for exploring the portfolio from the keyboard.
- **Project windows.** Each project opens with an overview, its architecture and media. A cinematic launch transition hands off from the video poster into the project window.
- **Music app** with a draggable mini-player, a boot screen, and an onboarding guide for first-time visitors.
- **Contact form** through EmailJS, and a downloadable resume (PDF and DOCX).
- **Motion** with GSAP, Framer Motion and Lenis smooth scrolling, with reduced-motion support.
- **Verification scripts** in `scripts/` check window sizing, window continuity and the music player in a real browser.

## Stack

React 18 · Vite · Tailwind CSS · GSAP · Framer Motion · three.js · EmailJS · GitHub Actions → GitHub Pages

## Run locally

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`. Pushing to `main` deploys it to GitHub Pages through `.github/workflows/deploy.yml`.

## Project structure

```
src/os/        desktop shell: window manager, dock, menu bar, Spotlight, boot screen, mobile shell
src/apps/      the apps: Projects, Terminal, Music, Resume, About, Contact, AI Lab, Systems
src/data/      project, skill and experience records
src/motion/    boot, window and project-launch animations
src/store/     global OS state
scripts/       browser verification scripts
```

The contact form needs EmailJS keys. See [EMAILJS_SETUP.md](EMAILJS_SETUP.md).
