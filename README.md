# PoppyUI Vue Dashboard

Demo admin template built with **Vue** + **[@poppyui/core](https://www.npmjs.com/package/@poppyui/core)** + **[@poppyui/icons](https://www.npmjs.com/package/@poppyui/icons)**.

Atomic layout:

```text
src/
  atoms/        # icon, avatar, progress, search
  components/   # sidenav, topbar, stat/chart cards, tables, timeline
  pages/        # dashboard page (shell + content)
```

## Develop

```bash
pnpm install
pnpm dev
```

Open http://localhost:5173/

## Build

```bash
pnpm build          # production, base /
pnpm build:gh       # GitHub Pages, base /vue-dashboard/
```

## GitHub Pages

1. Create a GitHub repo named **`vue-dashboard`** (or change the `--base` in `package.json` → `build:gh` to match your repo name).
2. Push this project to `main` (or `master`).
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow `.github/workflows/deploy-github-pages.yml` builds with `pnpm build:gh` and deploys.

Site URL will be:

`https://<user>.github.io/vue-dashboard/`

If the repo name differs, update the `--base` flag in the `build:gh` script.

## Stack

- Vue 3 (Vite, TypeScript)
- PoppyUI CSS classes (`menu`, `card`, `table`, `progress`, `avatar`, `breadcrumbs`, `timeline`, `btn`, `input`, …)
- Pure SVG charts (no chart library)
