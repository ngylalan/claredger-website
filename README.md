# Claredger website

Public static site for [claredger.com](https://claredger.com). Plain HTML, CSS, and a small optional language-preference script. No app or API code. No build step.

This repository is separate from the [Claredger app](https://github.com/ngylalan/Claredger).

## Page structure

English lives at the site root; Traditional Chinese under `/zh/`. Both locales work without JavaScript.

| Page | English | 繁體中文 |
| --- | --- | --- |
| Home | `/` | `/zh/` |
| How it works | `/how-it-works/` | `/zh/how-it-works/` |
| Features | `/features/` | `/zh/features/` |
| FAQ | `/faq/` | `/zh/faq/` |
| Contact | `/contact/` | `/zh/contact/` |
| Privacy Policy | `/privacy/` | `/zh/privacy/` |

Shared assets: `css/styles.css`, `js/lang.js` (nav toggle + optional language preference), `icon.png`, `CNAME`, `.nojekyll`.

## Notes

- The privacy policy English text matches the app’s policy (last updated May 2026). The Traditional Chinese page is a faithful translation. Contact on both copies is `claredger@gmail.com`, the mailbox currently in use, because `privacy@claredger.app` is not a registered domain.
- The App Store badge on marketing pages is a placeholder until a public listing exists. It is not a link.
- Intended for GitHub Pages at the domain root (`claredger.com`). Paths are site-root absolute (`/css/…`, `/how-it-works/`, etc.).
