import { useEffect, useRef, useState } from 'react';
import { asset, formatPrice, product } from '../product';
import { Icon } from './Icon';
import { Modal } from './Modal';

const navLinks = ['Collections', 'Men', 'Women', 'About', 'Contact'];

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  return <nav aria-label="Main navigation"><ul className="nav-list">
    {navLinks.map((item) => <li key={item}><a href="#product" onClick={onNavigate}>{item}</a></li>)}
  </ul></nav>;
}

export function Header({ cartQuantity, onRemove }: {
  cartQuantity: number;
  onRemove: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cartRef = useRef<HTMLElement>(null);
  const cartTitleRef = useRef<HTMLHeadingElement>(null);
  const desktopNav = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const query = window.matchMedia('(min-width: 800px)');
    const onResize = () => {
      if (query.matches) {
        setMenuOpen(false);
        requestAnimationFrame(() => desktopNav.current?.querySelector('a')?.focus());
      }
    };
    query.addEventListener('change', onResize);
    return () => query.removeEventListener('change', onResize);
  }, [menuOpen]);

  useEffect(() => {
    if (!cartOpen) return;
    cartTitleRef.current?.focus();
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !triggerRef.current?.contains(event.target) && !cartRef.current?.contains(event.target)) {
        setCartOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCartOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [cartOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header flex items-center">
      <button type="button" className="mobile-menu-trigger icon-button" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => { setCartOpen(false); setMenuOpen(true); }}><Icon name="menu" /></button>
      <a className="brand shrink-0" href="#product" aria-label="Sneakers home"><img src={asset('logo.svg')} alt="sneakers" width="138" height="20" /></a>
      <div className="desktop-nav" ref={desktopNav}><Navigation /></div>
      <div className="header-actions flex items-center ml-auto">
        <div className="cart-control" onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setCartOpen(false);
        }}>
          <button type="button" ref={triggerRef} className="cart-trigger icon-button" aria-label={`Cart, ${cartQuantity} ${cartQuantity === 1 ? 'item' : 'items'}`} aria-expanded={cartOpen} aria-controls="cart-panel" onClick={() => { setCheckoutNotice(false); setCartOpen((open) => !open); }}>
            <Icon name="cart" />
            {cartQuantity > 0 && <span className="cart-badge" aria-hidden="true">{cartQuantity}</span>}
          </button>
          <section ref={cartRef} id="cart-panel" className="cart-panel" aria-labelledby="cart-title" hidden={!cartOpen}>
            <h2 id="cart-title" ref={cartTitleRef} tabIndex={-1}>Cart</h2>
            {cartQuantity === 0 ? <p className="cart-empty">Your cart is empty.</p> : (
              <div className="cart-content">
                <div className="cart-item">
                  <img src={product.images[0]!.thumbnail} alt="" width="50" height="50" />
                  <div className="cart-item-details">
                    <p>{product.name}</p>
                    <p>{formatPrice(product.priceCents)} × {cartQuantity} <strong>{formatPrice(product.priceCents * cartQuantity)}</strong></p>
                  </div>
                  <button type="button" className="remove-button icon-button" aria-label={`Remove ${product.name} from cart`} onClick={() => { setCheckoutNotice(false); onRemove(); cartTitleRef.current?.focus(); }}><Icon name="delete" /></button>
                </div>
                <button type="button" className="primary-button checkout-button" onClick={() => setCheckoutNotice(true)}>Checkout</button>
                <p className="checkout-notice" role="status">{checkoutNotice ? 'This is a demo store. No payment will be collected.' : ''}</p>
              </div>
            )}
          </section>
        </div>
        <button type="button" className="avatar-button" aria-label="Account" aria-haspopup="dialog" onClick={(event) => {
          event.currentTarget.focus();
          setCartOpen(false);
          setAccountOpen(true);
        }}>
          <img className="avatar" src={asset('image-avatar.png')} alt="" width="50" height="50" />
        </button>
      </div>
      {accountOpen && <Modal label="Account" className="account-dialog" describedBy="account-description" onDismiss={() => setAccountOpen(false)}>
        <div className="account-dialog-content">
          <h2>Account</h2>
          <p id="account-description">You are shopping as a guest. Accounts are not available in this demo store.</p>
          <button type="button" className="primary-button" data-initial-focus onClick={() => setAccountOpen(false)}>Close</button>
        </div>
      </Modal>}
      {menuOpen && <Modal label="Navigation menu" className="menu-dialog" onDismiss={closeMenu}>
        <div className="menu-inner">
          <button type="button" className="menu-close icon-button" aria-label="Close menu" data-initial-focus onClick={closeMenu}><Icon name="close" /></button>
          <Navigation onNavigate={() => { closeMenu(); requestAnimationFrame(() => document.getElementById('product')?.focus()); }} />
        </div>
      </Modal>}
    </header>
  );
}
