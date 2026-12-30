import { useEffect, useRef, useState } from "react";
import { clampQuantity, maxQuantity } from "./product";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { ProductDetails } from "./components/ProductDetails";

export default function App() {
  const [quantity, setQuantity] = useState(0);
  const [cartQuantity, setCartQuantity] = useState(0);
  const [removalNotice, setRemovalNotice] = useState("");
  const [visibleNotice, setVisibleNotice] = useState("");
  const purchaseNoticeRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const notice = purchaseNoticeRef.current;
    // If the purchase button was at the bottom of the screen, reveal its
    // feedback without moving keyboard focus away from the button.
    if (visibleNotice && notice && notice.getBoundingClientRect().bottom > window.innerHeight) {
      notice.scrollIntoView({ block: "nearest" });
    }
  }, [visibleNotice]);

  function addToCart() {
    setRemovalNotice("");
    if (quantity === 0) {
      setVisibleNotice("Select a quantity before adding to your cart.");
      return;
    }
    const next = clampQuantity(cartQuantity + quantity);
    const added = next - cartQuantity;
    setCartQuantity(next);
    const success = `Added ${added} ${added === 1 ? "item" : "items"}. Cart now contains ${next}.`;
    const limit = `Your cart can contain up to ${maxQuantity} items.`;
    setVisibleNotice(added === 0 ? limit : added < quantity ? `${success} ${limit}` : success);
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
            setRemovalNotice("Item removed. Your cart is empty.");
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
            <p ref={purchaseNoticeRef} className="purchase-notice" role="status">
              {visibleNotice}
            </p>
          </div>
        </main>
        <p className="sr-only" role="status">
          {removalNotice}
        </p>
      </div>
      <footer className="attribution">
        Coded by <a href="https://github.com/yehudahason">Yehuda Hason</a>.
      </footer>
    </>
  );
}
