# E-commerce product page

A responsive sneaker product page built for the [Frontend Mentor](https://www.frontendmentor.io/) E-commerce product page challenge. The implementation uses the supplied design references and product photography.

## Features

- Responsive desktop gallery and mobile image carousel
- Thumbnail selection and an enlarged image lightbox with wraparound navigation (Left/Right Arrow, Home, and End)
- Quantity controls, shopping cart, item removal, and calculated totals
- Responsive mobile navigation
- Keyboard support, visible focus indicators, accessible names, native modal dialogs, live cart announcements, and forced-colors support

The checkout button demonstrates the interaction without processing payments. The navigation links lead to the product section because this challenge is a single-page storefront. The cart is session-only and resets on page reload.

## Built with

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Vitest and React Testing Library
- Playwright and axe-core for browser-based checks

## Getting started

Use Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Create a production build with `npm run build` and inspect it with `npm run preview`.

## Testing

```bash
npm test                       # Unit and component tests
npm run check                  # Type checking, production build and unit tests
npx playwright install chromium
npm run test:browser           # Responsive layouts, keyboard interactions, and axe
```

The browser suite requires permission to launch Chromium and run a local HTTP server. The GitHub Actions validation workflow installs Chromium and executes both test suites.

The design uses Kumbh Sans from Google Fonts, with a system sans-serif fallback if the font cannot load. Browser-based layout tests should be run with the font available for the most accurate visual comparison. Automated accessibility checks complement, but do not replace, manual screen reader and keyboard testing.

## Project structure

```text
src/
  components/     Header, cart, gallery, modal and product controls
  App.tsx         Product page and shared cart state
  product.ts      Product data, image navigation and price helpers
  styles.css      Theme tokens, layout and responsive styles
  *.test.*        Unit and component tests
public/images/    Original product photography and icons
tests/browser/    Browser-based interaction, layout and accessibility tests
design/           Supplied reference designs
```

The Vite build uses relative asset URLs, so the generated `dist/` can be hosted at the root of a site or on a GitHub Pages project path.

## Deployment

GitHub Actions automatically validates the app and publishes the production build to GitHub Pages on pushes to `main` once Pages is enabled.

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).

Pull requests and other branches run validation without deploying. Failed tests prevent deployment.

## Author

Coded by [Yehuda Hason](https://github.com/yehudahason).
