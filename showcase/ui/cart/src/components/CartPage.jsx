import { motion } from 'framer-motion';
import { ArrowLeft, CircleCheck } from 'lucide-react';
import { calculateCartTotal, groupCartItems } from '../utils/cart';

export function CartPage({ cartProducts, onClose, onCheckout }) {
  const items = groupCartItems(cartProducts);
  const total = calculateCartTotal(items);

  return (
    <motion.div
      className="cart-page"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div className="cart-header">
        <button className="back-btn" onClick={onClose}>
          <ArrowLeft size={24} />
        </button>
        <h1 className="cart-title">Your Cart</h1>
      </div>

      <div className="cart-content">
        {items.length === 0 ? (
          <div className="empty-cart">
            <h2>Your bag is empty!</h2>
            <p>Add some fresh items to get started.</p>
          </div>
        ) : (
          <div className="cart-items-list">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                className="cart-item-row"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <span className="cart-item-weight">{item.weight}</span>
                  <div className="cart-item-price-qty">
                    <span className="cart-item-price">{item.price}</span>
                    <span className="cart-item-qty">x{item.quantity}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="cart-footer">
          <div className="cart-total-row">
            <span>Total to pay</span>
            <span className="total-amount">₹{total}</span>
          </div>
          <button className="checkout-btn" onClick={onCheckout}>
            <span>Complete to Checkout</span>
            <CircleCheck size={20} />
          </button>
        </div>
      )}
    </motion.div>
  );
}
