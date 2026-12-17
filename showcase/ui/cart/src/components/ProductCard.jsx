import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export function ProductCard({ product, index, imageRef, onAddToCart }) {
  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      <div className="image-container">
        <img ref={imageRef} src={product.image} alt={product.name} className="product-image" />
      </div>
      <div className="delivery-badge">
        <Zap size={12} fill="#0d9e4f" stroke="#0d9e4f" />
        {product.time}
      </div>
      <div className="product-info">
        <h2 className="product-title">{product.name}</h2>
        <span className="product-weight">{product.weight}</span>
      </div>
      <div className="product-bottom">
        <span className="product-price">{product.price}</span>
        <motion.button
          className="add-btn"
          onClick={(event) => onAddToCart(product, event)}
          whileTap={{ scale: 0.92 }}
        >
          ADD
        </motion.button>
      </div>
    </motion.div>
  );
}
