# Turbopack: CSS `url()` ignores `assetPrefix` with `experimental.inlineCss`

```sh
npm install
npm run build
grep -o '<link rel="preload"[^>]*as="font"[^>]*>' .next/server/app/index.html
grep -o 'url(/[^)]*woff2)' .next/server/app/index.html | sort -u
```

The font preload uses `/assets/_next/static/media/...`. The `@font-face` `url()` in the inlined `<style>` and in `.next/static/chunks/*.css` uses `/_next/static/media/...`, without the prefix. The same is true for `url("./dot.svg")` in `app/globals.css`.

Run `npm start` and open http://localhost:3000 with the Network panel open: the browser downloads the same font twice, once from each URL.
