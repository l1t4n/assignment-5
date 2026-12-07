# AI use

## Assignment 5: Daedalus landing page

**AI used:** Claude Opus 5.5 (`claude-opus-5-5`), in Claude Code (the VS Code extension).

### What AI did

AI generated the UI code and the privacy text. The developer gave the design system (colours, font sizes, spacing, radius, app screenshots in `References/`) and the rules: BEM, colours only as CSS variables, SCSS with `@use` and a breakpoint mixin, and only design-system values. The developer reviewed every section in the browser before it was committed.

The AI did the following:

- set up the folder structure, design tokens, breakpoint mixin and the daisyUI `daedalus` theme
- wrote the markup and SCSS for the navbar, hero, cards, tabs and footer
- set up the cookie banner (vanilla-cookieconsent) and loaded GA4 only after consent
- wrote the text of the Privacy & Cookie page
- set up the GitHub Pages deployment (Vite `base` path and a GitHub Actions workflow)

### UI: what had to be corrected

1. **The CTA button had a glow and a border.** The AI set `--depth: 1` in the theme, so daisyUI gave the button a coloured drop shadow and a darker 1px border. The developer noticed it, and the shadow and border were removed from the CTA.
2. **The cards were redesigned.** The first version had the photo on top and the text below on Gray-100, like the app's design card. The developer asked for Nike-style tiles instead: square corners, a bigger title, and white text on the photo. The AI made the dark gradient behind the text solid Nike Black at the bottom. The developer changed it to about 60% opacity.
3. **The hero image had rounded corners.** The developer removed them by hand, to match the square cards.
4. **The hero title was changed by the developer**, from "Design your own sole." to "Design your own sneaker."
5. **The header logo was too small.** The AI first made it 32px. The developer asked for it to be bigger without making the header taller. The AI worked out the space left in the navbar and made it 48px (`space(l) + space(s)`, since there is no 48px token).

### Deployment: what had to be corrected

6. **The live site had no styling.** The AI hadn't prepared the project for GitHub Pages. Pages served the unbuilt source files (SCSS and Tailwind, which a browser can't use) under `/assignment-5/`. The developer found it when they opened the site. The fix was a `base: '/assignment-5/'` setting plus a workflow that builds the site and publishes `dist/`.
7. **The first deploy failed.** The AI wrote the workflow with outdated GitHub Actions versions, and the step that publishes the build couldn't find the uploaded files. The AI updated all actions to their current versions in a second commit.

### Cookie consent: what had to be corrected

8. **Withdrawing consent left a GA cookie behind.** The developer found this during the DevTools test (Accept, then Cookie settings → Reject): `_ga` was deleted, but `_ga_8Y7DH996X1` was still there. The library deletes the cookies first and only reloads the page a moment later, and the GA script that was still running wrote its session cookie again in between. The AI fixed it in two ways:
   - GA is now turned off before the reload (Google's `ga-disable-<ID>` flag and `analytics_storage: 'denied'`), and the cookies are deleted again.
   - On every page load where analytics is rejected, any leftover `_ga` cookie is deleted.
9. **An ad blocker made the test look broken.** In the developer's normal browser, uBlock Origin replaced the GA script with an empty stub, so no `_ga` cookies appeared even after Accept. This wasn't a code error. The AI recognised it from the Network tab (a 307 redirect to `google-analytics_analytics.js`), and the test was repeated in an incognito window.

### Privacy text

The AI wrote the whole text of `privacy.html`. The developer read it and approved it without changes. Some points to note:

- The AI changed one sentence itself before the review. It first wrote that GA collects "how far you scroll", but GA4's automatic scroll tracking only records whether you reach the bottom of a page.
- The AI couldn't check two settings in the GA4 account, so it wrote them carefully:
  - **Data retention:** it wrote "the retention period set in our Google Analytics property (Google's default is 2 months)".
  - **Advertising:** it wrote that Google Signals is off and there is no Google Ads link. Both are the defaults for a new property, and nothing was changed.
- The statement that GitHub Pages logs IP addresses comes from GitHub's own documentation. It's included because that logging happens whether or not you accept cookies.

### Other mistakes

- **A file was committed without review.** The AI committed with "add all" (`git add -A`), which also included the logo file the developer had just added. The developer chose to keep it in that commit. After that, the AI only staged files it had checked.
- **The tag was created too early.** The `assignment-5` tag was created before this file and the README existed. The developer asked to update it, so the tag was moved to the commit that adds them.
