# personal-website

Personal site and small experiments. The git repo is a container for multiple projects, not a Next.js app at the root.

```
web/     Next.js site (CV + in-browser XGBoost widget)
```

Later folders (uv Python tools, etc.) can sit beside `web/`.

## Site

```bash
cd web
npm install
npm run generate-dataset   # one-off; dataset is committed
npm run dev
```

## Cloudflare Pages

The site is a static export (`output: "export"`) hosted on Cloudflare Pages.

- Root directory: `web`
- Build command: `npm run build`
- Output directory: `out`

`public/_headers` sets image content types for the extensionless metadata images.

Public hostname is `https://markcsizmadia.com` (`www` redirects there via Cloudflare).
