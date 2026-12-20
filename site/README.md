# mnc.moespark.dev

Official website for the [MIT-No-Claude License](../README.md). The site is
built with VitePress 1.6.4 and is deployed as a static site.

- Production: <https://mnc.moespark.dev/>
- Chinese: <https://mnc.moespark.dev/zh-cn/>
- Current version: 2.0 (Draft Specification for legal review)
- Source-available, not OSI-approved open source

## Content model

The repository root holds the canonical texts. The website does not maintain a
second copy of them. `scripts/sync-content.mjs` copies each root document into
the site source tree before every development or production build, adds front
matter, rewrites repository-relative links to site routes, and normalizes the
page heading for readability.

| Root document | English route | Chinese route |
| --- | --- | --- |
| `LICENSE` | `/license/2.0` | — |
| `LICENSE.zh-CN.md` | — | `/zh-cn/license/2.0` |
| `FAQ.md` | `/faq` | — |
| `FAQ.zh-CN.md` | — | `/zh-cn/faq` |
| `COMPLIANCE.md` | `/compliance` | — |
| `COMPLIANCE.zh-CN.md` | — | `/zh-cn/compliance` |
| `EXCEPTIONS.md` | `/exceptions` | — |
| `EXCEPTIONS.zh-CN.md` | — | `/zh-cn/exceptions` |
| `EXCEPTION-GRANT-TEMPLATE.md` | `/exceptions/template` | `/zh-cn/exceptions/template` |
| `CHANGELOG.md` | `/changelog` | — |
| `CHANGELOG.zh-CN.md` | — | `/zh-cn/changelog` |
| `README.md` | `/project` | — |
| `README.zh-CN.md` | — | `/zh-cn/project` |

Generated pages are excluded from version control. They are recreated from the
root documents on each build. If a root document gains a relative link that is
not listed in `LINK_MAP`, the sync script fails instead of emitting a broken
site link.

Hand-authored site pages:

- `docs/index.md` and `docs/zh-cn/index.md` — the home page shell, which
  renders `docs/.vitepress/theme/components/HomePage.vue`.
- `docs/versions.md` and `docs/zh-cn/versions.md` — the release history and
  links to the archived version texts.
- `docs/.vitepress/config.mts` — locales, navigation, sidebars, search,
  canonical URLs, hreflang alternates, and the sitemap host.
- `docs/.vitepress/theme/style.css` — theme variables and typography.

## Development

Requirements: Node.js 20.11 or later (the scripts use `import.meta.dirname`).

```sh
cd site
npm install
npm run dev
npm run build
npm run check:links
npm run check
```

- `npm run dev` syncs the root documents and starts the VitePress development
  server.
- `npm run build` syncs and writes the production site to
  `docs/.vitepress/dist`.
- `npm run check:links` crawls the built HTML and verifies every internal link
  and heading anchor.
- `npm run check` runs the build and the link checker together.

The site keeps a single light appearance. The editorial styling uses a cream
paper background, an ink-coloured text palette, and a vermilion accent.

## Deployment

The output is entirely static. Copy the contents of
`docs/.vitepress/dist/` to the webroot, for example:

```sh
rsync -az --delete --chown=www-data:www-data \
  docs/.vitepress/dist/ user@example.com:/srv/mnc-site/
```

`cleanUrls` is enabled, so the web server must resolve an extensionless path to
its HTML file. An nginx location block that does so is:

```nginx
root /srv/mnc-site;
index index.html;

location / {
    try_files $uri $uri.html $uri/index.html =404;
}

location ^~ /assets/ {
    add_header Cache-Control "public, max-age=2592000, immutable";
    try_files $uri =404;
}

error_page 404 /404.html;
```

The production site is operated by the Copyright Holder.
