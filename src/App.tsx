import { useState } from "react";
import { clampQuantity, maxQuantity } from "./product";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { ProductDetails } from "./components/ProductDetails";

export default function App() {
  const [quantity, setQuantity] = useState(0);
  const [cartQuantity, setCartQuantity] = useState(0);
  const [notice, setNotice] = useState("");
  const [visibleNotice, setVisibleNotice] = useState("");

  function addToCart() {
    if (quantity === 0) {
      setNotice("");
      setVisibleNotice("Select a quantity before adding to your cart.");
      return;
    }
    const next = clampQuantity(cartQuantity + quantity);
    const added = next - cartQuantity;
    setCartQuantity(next);
    setNotice(
      added > 0
        ? `Added ${added} ${added === 1 ? "item" : "items"}. Cart now contains ${next}.`
        : "",
    );
    setVisibleNotice(
      next === maxQuantity && added < quantity
        ? `Your cart can contain up to ${maxQuantity} items.`
        : "",
    );
  }

  return (
    <>
      <div className="page">
        <a href="#product" className="skip-link">
          Skip to product
        </a>
        <Header
          cartQuantity={cartQuantity}
          onRemove={() => {
            setCartQuantity(0);
            setNotice("Item removed. Your cart is empty.");
            setVisibleNotice("");
          }}
        />
        <main id="product" tabIndex={-1} className="product-layout">
          <Gallery />
          <div className="product-information">
            <ProductDetails
              quantity={quantity}
              setQuantity={(value) => {
                setQuantity(value);
                setVisibleNotice("");
              }}
              onAdd={addToCart}
            />
            <p className="purchase-notice" role="status">
              {visibleNotice}
            </p>
          </div>
        </main>
        <p className="sr-only" role="status">
          {notice}
        </p>
      </div>
      <footer className="attribution">
        Coded by <a href="https://github.com/yehudahason">Yehuda Hason</a>.
      </footer>
    </>
  );
}
