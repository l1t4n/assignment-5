# Daedalus landing page

A landing page for **Daedalus**, a (fictional) Nike app for designing your own sneakers. It's a school project for assignment 5.

**Live site:** https://l1t4n.github.io/assignment-5/

It's built with Vite, Tailwind CSS v4, daisyUI 5 (with its own `daedalus` theme) and SCSS.

## Running the project

You need Node.js 20 or newer.

```bash
npm install       # install dependencies
npm run dev       # start the dev server
```

Open **http://localhost:5173/assignment-5/**. The `/assignment-5/` part is needed because the site is configured for GitHub Pages (`base` in `vite.config.js`).

Other commands:

```bash
npm run build     # production build into dist/ (index.html + privacy.html)
npm run preview   # serve the built dist/ locally
```

### Deployment

Every push to `main` runs the GitHub Actions workflow in `.github/workflows/deploy.yml`. The workflow builds the site with Vite and publishes `dist/` to GitHub Pages.

## Analytics

**Choice: Google Analytics 4** (property `G-8Y7DH996X1`), loaded **only after the visitor accepts** in a cookie banner made with [vanilla-cookieconsent](https://github.com/orestbida/cookieconsent) v3.

Why GA4 and not a cookieless tool: GA4 sets real cookies (`_ga`, `_ga_<ID>`). That makes the consent visible and testable in DevTools: the cookies appear after Accept and are missing after Reject. A cookieless tool would show no difference in the cookie list.

How it works:

- The two GA4 `<script>` tags in `index.html` and `privacy.html` have `type="text/plain" data-category="analytics"`. The browser doesn't download or run them until the consent library enables them after **Accept**.
- **Reject** sets only the necessary `cc_cookie`, which stores the choice. No analytics cookies are set.
- **Cookie settings** in the footer reopens the banner. Withdrawing consent does four things:
  - turns GA off (`ga-disable-<ID>` and `analytics_storage: 'denied'`)
  - deletes the `_ga` cookies
  - reloads the page
  - on every later page load, deletes any leftover `_ga` cookies while analytics is rejected
- The **Privacy & Cookie page** (`privacy.html`) explains what is collected and lists every cookie. It's linked from the banner and the footer.

The consent setup is in `src/cookie-consent.js`.

### Checking it in DevTools

Use a window **without an ad blocker**, for example incognito. uBlock Origin and similar blockers replace the GA script with an empty stub, so no `_ga` cookies appear even after Accept.

1. Clear the site's cookies and reload. **Application → Cookies** is empty, and **Network** (filter `google`) shows nothing.
2. Click **Reject**. Only `cc_cookie` appears, and still no Google requests are made.
3. Click **Cookie settings → Accept**. `gtag/js?id=G-8Y7DH996X1` and `collect` requests appear, together with the `_ga` and `_ga_8Y7DH996X1` cookies.
4. Click **Cookie settings → Reject**. The page reloads, and only `cc_cookie` is left.

## Project structure

```
index.html                    landing page: navbar, hero, cards, tabs, footer
privacy.html                  Privacy & Cookie page
public/                       images and logo
src/main.js                   imports styles and the cookie banner
src/cookie-consent.js         vanilla-cookieconsent setup (GA4 consent)
src/styles/tailwind.css       Tailwind + daisyUI + "daedalus" theme (all colours)
src/styles/main.scss          SCSS entry (@use of all partials)
src/styles/abstracts/         design tokens (spacing, radius, font sizes) and the breakpoint mixin
src/styles/components/        one BEM block per file
.github/workflows/deploy.yml  build + deploy to GitHub Pages
```

Photos: Unsplash.
