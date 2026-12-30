import { fireEvent, render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { expect, it } from 'vitest';
import App from './App';

async function audit(container: HTMLElement) {
  const result = await axe.run(container, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    // JSDOM does not render pixels; contrast is covered in the browser suite.
    rules: { 'color-contrast': { enabled: false } },
  });
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
}

it('has no detectable structural accessibility violations in the product, cart, gallery, or account', async () => {
  const { container } = render(<App />);
  await audit(container);
  fireEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));
  fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
  fireEvent.click(screen.getByRole('button', { name: 'Cart, 1 item' }));
  await audit(container);
  fireEvent.keyDown(document, { key: 'Escape' });
  fireEvent.click(screen.getByRole('button', { name: /Enlarge image 1/ }));
  await audit(container);
  fireEvent.click(screen.getByRole('button', { name: 'Close gallery' }));
  fireEvent.click(screen.getByRole('button', { name: 'Account' }));
  await audit(container);
});
