# Web 3D de plataformas

React Three Fiber + Rapier. Move with WASD/arrows, jump with Space; each platform is a section. The navbar makes the character jump to a section automatically.

```sh
npm ci
npm run dev     # dev server
npm run lint
npm run build   # tsc + vite build into dist/
```

## Adding a section

Add an entry to `src/content/sections.json` (`id`, `label`, `title`, `color`, `body`, optional `links`). A platform is created automatically, laid out along the path; `position` / `size` are optional overrides. No 3D code changes needed.
