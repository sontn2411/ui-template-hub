import { useRef, useState } from 'react';

/**
 * Coordinates cart state, flying thumbnail trajectories, and bag bounce animations.
 */
export function useCartAnimation() {
  const [cartCount, setCartCount] = useState(0);
  const [flyingItems, setFlyingItems] = useState([]);
  const [bagItems, setBagItems] = useState([]);
  const [cartProducts, setCartProducts] = useState([]);
  const [pendingOpen, setPendingOpen] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const bagRef = useRef(null);
  const productImageRefs = useRef({});

  const registerProductImage = (productId) => (element) => {
    productImageRefs.current[productId] = element;
  };

  const handleAddToCart = (product, event) => {
    const button = event.currentTarget;
    button.style.pointerEvents = 'none';
    setTimeout(() => {
      button.style.pointerEvents = 'auto';
    }, 1000);

    const imageEl = productImageRefs.current[product.id];
    const bagEl = bagRef.current;

    if (imageEl && bagEl) {
      const imageRect = imageEl.getBoundingClientRect();
      const bagRect = bagEl.getBoundingClientRect();

      imageEl.style.opacity = '0';
      imageEl.style.transition = 'opacity 0.08s ease-out';

      const newFlyingItem = {
        id: Date.now() + Math.random(),
        productId: product.id,
        image: product.image,
        startX: imageRect.left,
        startY: imageRect.top,
        width: imageRect.width,
        height: imageRect.height,
        endX: bagRect.left + bagRect.width / 2 - 19,
        endY: bagRect.top + bagRect.height / 2 - 19,
        fullProduct: product,
      };

      setFlyingItems((prev) => [...prev, newFlyingItem]);
      setTimeout(() => {
        setPendingOpen((prev) => prev + 1);
      }, 650);
    } else {
      setCartCount((prev) => prev + 1);
    }
  };

  const handleFlyingComplete = (flyingItem) => {
    setFlyingItems((prev) => prev.filter((item) => item.id !== flyingItem.id));
    setPendingOpen((prev) => prev - 1);
    setCartCount((prev) => prev + 1);
    setBagItems((prev) =>
      [...prev, { id: Date.now() + Math.random(), image: flyingItem.image }].slice(-3)
    );
    setCartProducts((prev) => [...prev, flyingItem.fullProduct]);

    const imageEl = productImageRefs.current[flyingItem.productId];
    if (imageEl) {
      imageEl.style.transition = 'opacity 0.4s ease-in 0.15s';
      imageEl.style.opacity = '1';
    }

    if (bagRef.current) {
      bagRef.current.animate(
        [
          { transform: 'translate(-50%, -50%) scale(1)' },
          { transform: 'translate(-50%, -50%) scale(1.25)' },
          { transform: 'translate(-50%, -50%) scale(0.95)' },
          { transform: 'translate(-50%, -50%) scale(1)' },
        ],
        {
          duration: 400,
          easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        }
      );
    }
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const handleCheckout = () => {
    alert('Order placed successfully! 🚀');
    setCartProducts([]);
    setBagItems([]);
    setCartCount(0);
    setIsCartOpen(false);
  };

  return {
    cartCount,
    flyingItems,
    bagItems,
    cartProducts,
    pendingOpen,
    isCartOpen,
    bagRef,
    registerProductImage,
    handleAddToCart,
    handleFlyingComplete,
    openCart,
    closeCart,
    handleCheckout,
  };
}
