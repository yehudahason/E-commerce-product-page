import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

const button = (name: string | RegExp) => screen.getByRole('button', { name });
const click = (name: string | RegExp) => fireEvent.click(button(name));

describe('product purchase', () => {
  it('renders the challenge content, prices, and landmarks', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Fall Limited Edition Sneakers' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText('$125.00')).toBeInTheDocument();
    expect(screen.getByText('$250.00')).toBeInTheDocument();
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('does not reduce quantity below zero and provides feedback for zero additions', () => {
    render(<App />);
    expect(button('Decrease quantity')).toHaveAttribute('aria-disabled', 'true');
    click('Decrease quantity');
    expect(screen.getByLabelText('Selected quantity')).toHaveTextContent('0');
    click('Add to cart');
    expect(screen.getByText('Select a quantity before adding to your cart.')).toBeInTheDocument();
    expect(button('Cart, 0 items')).toBeInTheDocument();
  });

  it('adds items cumulatively and renders an accurate cart total', () => {
    render(<App />);
    click('Increase quantity');
    click('Increase quantity');
    click('Add to cart');
    expect(button('Cart, 2 items')).toBeInTheDocument();
    expect(screen.getByText('Added 2 items. Cart now contains 2.')).toHaveClass('purchase-notice');
    click('Decrease quantity');
    click('Add to cart');
    expect(screen.getByText('Added 1 item. Cart now contains 3.')).toHaveClass('purchase-notice');
    expect(screen.getAllByRole('status').filter((status) => status.textContent === 'Added 1 item. Cart now contains 3.')).toHaveLength(1);
    click('Cart, 3 items');
    const cart = screen.getByRole('region', { name: 'Cart' });
    expect(within(cart).getByText('$375.00')).toBeInTheDocument();
    expect(within(cart).getByText('Fall Limited Edition Sneakers')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cart' })).toHaveFocus();
  });

  it('shows empty cart and restores focus after removing the item', () => {
    render(<App />);
    click('Cart, 0 items');
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(button('Cart, 0 items')).toHaveFocus();
    click('Increase quantity');
    click('Add to cart');
    click('Cart, 1 item');
    click(/Remove Fall Limited Edition Sneakers/);
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    expect(button('Cart, 0 items')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cart' })).toHaveFocus();
  });

  it('labels checkout as a demo rather than processing an order', () => {
    render(<App />);
    click('Increase quantity');
    click('Add to cart');
    click('Cart, 1 item');
    click('Checkout');
    expect(screen.getByText('This is a demo store. No payment will be collected.')).toBeInTheDocument();
  });

  it('closes the cart when clicking outside', () => {
    render(<App />);
    click('Cart, 0 items');
    fireEvent.pointerDown(screen.getByRole('heading', { level: 1 }));
    expect(button('Cart, 0 items')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('region', { name: 'Cart' })).not.toBeInTheDocument();
  });

  it('caps quantity and cart count at 99', () => {
    render(<App />);
    for (let i = 0; i < 100; i++) click('Increase quantity');
    expect(screen.getByLabelText('Selected quantity')).toHaveTextContent('99');
    expect(button('Increase quantity')).toHaveAttribute('aria-disabled', 'true');
    click('Add to cart');
    click('Add to cart');
    expect(button('Cart, 99 items')).toBeInTheDocument();
    expect(screen.getByText('Your cart can contain up to 99 items.')).toBeInTheDocument();
  });

  it('reports both the successful partial addition and the cart limit in one status', () => {
    render(<App />);
    for (let i = 0; i < 98; i++) click('Increase quantity');
    click('Add to cart');
    click('Add to cart');
    const message = 'Added 1 item. Cart now contains 99. Your cart can contain up to 99 items.';
    expect(screen.getByText(message)).toHaveClass('purchase-notice');
    expect(screen.getAllByRole('status').filter((status) => status.textContent === message)).toHaveLength(1);
    expect(button('Cart, 99 items')).toBeInTheDocument();
    click('Add to cart');
    expect(screen.getByText('Your cart can contain up to 99 items.')).toHaveClass('purchase-notice');
  });
});

describe('product gallery and navigation', () => {
  it('changes images with thumbnails and updates pressed state', () => {
    render(<App />);
    click(/View image 2:/);
    expect(button(/Enlarge image 2:/)).toBeInTheDocument();
    expect(button(/View image 2:/)).toHaveAttribute('aria-pressed', 'true');
    expect(button(/View image 1:/)).toHaveAttribute('aria-pressed', 'false');
  });

  it('wraps using the carousel arrows', () => {
    render(<App />);
    click('Previous image');
    expect(button(/Enlarge image 4:/)).toBeInTheDocument();
    click('Next image');
    expect(button(/Enlarge image 1:/)).toBeInTheDocument();
  });

  it('moves through the main gallery with arrows, Home, and End without opening the lightbox', () => {
    render(<App />);
    const hero = button(/Enlarge image 1:/);
    hero.focus();
    fireEvent.keyDown(hero, { key: 'ArrowLeft' });
    expect(button(/Enlarge image 4:/)).toHaveFocus();
    fireEvent.keyDown(hero, { key: 'ArrowRight' });
    expect(button(/Enlarge image 1:/)).toHaveFocus();
    fireEvent.keyDown(hero, { key: 'End' });
    expect(button(/Enlarge image 4:/)).toHaveFocus();
    fireEvent.keyDown(hero, { key: 'Home' });
    expect(button(/Enlarge image 1:/)).toHaveFocus();
    fireEvent.keyDown(hero, { key: 'ArrowRight', altKey: true });
    expect(button(/Enlarge image 1:/)).toHaveFocus();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('moves focus with thumbnail selection and updates the selected image', () => {
    render(<App />);
    const first = button(/View image 1:/);
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowRight' });
    const second = button(/View image 2:/);
    expect(second).toHaveFocus();
    expect(second).toHaveAttribute('aria-pressed', 'true');
    expect(button(/Enlarge image 2:/)).toBeInTheDocument();
    fireEvent.keyDown(second, { key: 'ArrowLeft' });
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute('aria-pressed', 'true');
    const third = button(/View image 3:/);
    third.focus();
    fireEvent.keyDown(third, { key: 'ArrowRight' });
    expect(button(/View image 4:/)).toHaveFocus();
    expect(button(/View image 4:/)).toHaveAttribute('aria-pressed', 'true');
  });

  it('opens a named modal at the selected image and supports arrow keys', () => {
    render(<App />);
    click(/View image 3:/);
    click(/Enlarge image 3:/);
    const dialog = screen.getByRole('dialog', { name: 'Product image gallery' });
    expect(within(dialog).getByRole('button', { name: 'Close gallery' })).toHaveFocus();
    expect(within(dialog).getByRole('button', { name: /View image 3:/ })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    expect(within(dialog).getByRole('button', { name: /View image 4:/ })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    expect(within(dialog).getByRole('button', { name: /View image 1:/ })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close gallery' }));
    expect(screen.queryByRole('dialog', { name: 'Product image gallery' })).not.toBeInTheDocument();
    expect(button(/Enlarge image 3:/)).toBeInTheDocument();
  });

  it('opens a named navigation dialog and closes it with its close button', () => {
    render(<App />);
    click('Open menu');
    const menu = screen.getByRole('dialog', { name: 'Navigation menu' });
    expect(within(menu).getByRole('button', { name: 'Close menu' })).toHaveFocus();
    expect(within(menu).getAllByRole('link')).toHaveLength(5);
    fireEvent.click(within(menu).getByRole('button', { name: 'Close menu' }));
    expect(screen.queryByRole('dialog', { name: 'Navigation menu' })).not.toBeInTheDocument();
    expect(button('Open menu')).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens an accessible account dialog that explains guest shopping', () => {
    render(<App />);
    const account = button('Account');
    expect(account).toHaveAttribute('aria-haspopup', 'dialog');
    click('Account');
    const dialog = screen.getByRole('dialog', { name: 'Account' });
    expect(dialog).toHaveAccessibleDescription(/shopping as a guest/);
    const close = within(dialog).getByRole('button', { name: 'Close' });
    expect(close).toHaveFocus();
    fireEvent.click(close);
    expect(screen.queryByRole('dialog', { name: 'Account' })).not.toBeInTheDocument();
  });
});
