import { clampQuantity, formatPrice, maxQuantity, product } from '../product';
import { Icon } from './Icon';

export function ProductDetails({ quantity, setQuantity, onAdd }: {
  quantity: number;
  setQuantity: (value: number) => void;
  onAdd: () => void;
}) {
  const discount = Math.round((1 - product.priceCents / product.originalPriceCents) * 100);
  return (
    <section className="product-details min-w-0" aria-labelledby="product-title">
      <p className="company-name">{product.company}</p>
      <h1 id="product-title">{product.name}</h1>
      <p className="description">{product.description}</p>
      <div className="pricing">
        <div className="flex items-center gap-4">
          <p className="current-price"><span className="sr-only">Current price: </span>{formatPrice(product.priceCents)}</p>
          <p className="discount">{discount}%<span className="sr-only"> off</span></p>
        </div>
        <p className="original-price"><span className="sr-only">Original price: </span><s>{formatPrice(product.originalPriceCents)}</s></p>
      </div>
      <div className="purchase-controls">
        <div className="quantity flex items-center justify-between" role="group" aria-label="Quantity">
          <button type="button" className="quantity-button" aria-label="Decrease quantity" aria-disabled={quantity === 0} onClick={() => setQuantity(clampQuantity(quantity - 1))}><Icon name="minus" /></button>
          <output aria-label="Selected quantity" aria-live="polite">{quantity}</output>
          <button type="button" className="quantity-button" aria-label="Increase quantity" aria-disabled={quantity === maxQuantity} onClick={() => setQuantity(clampQuantity(quantity + 1))}><Icon name="plus" /></button>
        </div>
        <button type="button" className="primary-button add-button" onClick={onAdd}><Icon name="cart" />Add to cart</button>
      </div>
    </section>
  );
}
