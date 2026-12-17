import { AnimatePresence } from 'framer-motion';
import { CartPage } from './components/CartPage';
import { FloatingBag } from './components/FloatingBag';
import { FlyingItemsLayer } from './components/FlyingItemsLayer';
import { ProductCard } from './components/ProductCard';
import { PRODUCTS } from './data/products';
import { useCartAnimation } from './hooks/useCartAnimation';

export default function App() {
  const {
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
  } = useCartAnimation();

  return (
    <div className="app-container">
      <h1 className="section-title">Popular Products</h1>
      <div className="products-grid">
        {PRODUCTS.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            imageRef={registerProductImage(product.id)}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      <FloatingBag
        bagRef={bagRef}
        cartCount={cartCount}
        pendingOpen={pendingOpen}
        bagItems={bagItems}
        onOpenCart={openCart}
      />

      <FlyingItemsLayer flyingItems={flyingItems} onFlyingComplete={handleFlyingComplete} />

      <AnimatePresence>
        {isCartOpen && (
          <CartPage
            cartProducts={cartProducts}
            onClose={closeCart}
            onCheckout={handleCheckout}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
