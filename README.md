# Frontend Mentor - E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). It is a responsive, accessible sneaker product page built with React, TypeScript, Vite, and Tailwind CSS.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Accessibility](#accessibility)
  - [Technical takeaways](#technical-takeaways)
  - [Continued development](#continued-development)
  - [AI collaboration](#ai-collaboration)
- [Getting started](#getting-started)
- [Testing](#testing)
- [Deployment](#deployment)
- [Author](#author)

## Overview

### The challenge

Users can:

- View a responsive layout across desktop, tablet, and mobile screen sizes.
- See hover and keyboard focus states for interactive elements.
- Switch product images using thumbnails, carousel controls, or the keyboard.
- Open an enlarged product image in a lightbox.
- Select a quantity and add items to the shopping cart.
- View the cart, calculate the total, and remove items.
- Open an accessible guest-account dialog from the avatar.

This is a single-page demonstration storefront. Accounts and payment processing are not implemented, and cart contents reset when the page is reloaded.

### Screenshot

![Screenshot of the e-commerce product page](./screenshot.png)

### Links

- [Live site](https://yehudahason.github.io/E-commerce-product-page/)
- [GitHub repository](https://github.com/yehudahason/E-commerce-product-page)
- [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6)

## My process

### Built with

- Semantic HTML5
- CSS Grid, Flexbox, custom properties, and a mobile-first layout
- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Vitest and React Testing Library
- Playwright and axe-core
- GitHub Actions and GitHub Pages

### Accessibility

- Semantic landmarks and a skip-to-content link.
- Accessible names and visible focus indicators for interactive controls.
- Native modal dialogs with focus containment and restoration.
- Left and Right Arrow, Home, and End navigation for the gallery.
- Escape to close the lightbox, mobile menu, and cart.
- Visible purchase feedback with live announcements for cart changes and image selection.
- A lightbox that adapts to short viewports, with stable scrollbar spacing when dialogs open.
- Support for forced-colors mode and screen reader navigation.

### Technical takeaways

- Shared React state keeps the selected quantity and cart totals consistent.
- Integer-cent calculations avoid floating-point currency rounding issues.
- Native dialogs simplify focus management and background interaction.
- Component and browser tests cover both business logic and rendered behavior.

### Continued development

Future improvements could include persistent carts, a real checkout integration, self-hosted fonts, and manual testing with a wider range of assistive technologies.

### AI collaboration

ChatGPT assisted with implementation, design matching, accessibility improvements, test development, debugging, and GitHub Actions configuration.

## Getting started

Use Node.js 24 and npm.

```bash
npm ci
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Testing

```bash
npm test                       # Vitest unit and component tests
npm run check                  # Type checking, build, and unit tests
npx playwright install chromium
npm run test:browser           # Browser, layout, keyboard, and axe tests
```

The browser suite requires permission to launch Chromium and start a local HTTP server. Automated accessibility tests supplement, but do not replace, manual keyboard and screen reader testing.

The design uses Kumbh Sans from Google Fonts, with a system sans-serif fallback.

## Deployment

GitHub Actions validates the project and automatically deploys the production build to GitHub Pages on pushes to `main`, provided GitHub Pages is configured to use GitHub Actions as its source. Failed tests prevent deployment.

## Author

Coded by [Yehuda Hason](https://github.com/yehudahason).
