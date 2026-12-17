import { motion } from 'framer-motion';

export function ProductCard({ product, index, portalCenter, target }) {
  const width = target.w;
  const height = target.h;
  const startLeft = portalCenter.x - width / 2;
  const startTop = portalCenter.y - height / 2;
  const targetLeft = target.x - width / 2;
  const targetTop = target.y - height / 2;
  const tiltZ = index % 2 === 0 ? -12 : 12;

  return (
    <motion.div
      initial={{
        position: 'fixed',
        left: startLeft,
        top: startTop,
        width,
        height,
        opacity: 0,
        scale: 0,
        rotateZ: tiltZ,
        rotateX: 45,
        filter: 'blur(12px)',
        zIndex: 100 - index,
      }}
      animate={{
        left: targetLeft,
        top: [startTop, startTop - 180, targetTop],
        opacity: [0, 1, 1],
        scale: [0, 0.25, 1],
        rotateZ: 0,
        rotateX: 0,
        filter: 'blur(0px)',
      }}
      exit={{
        left: startLeft,
        top: startTop,
        opacity: 0,
        scale: 0,
        rotateZ: tiltZ,
        rotateX: 45,
        filter: 'blur(12px)',
        transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
      }}
      transition={{
        default: {
          type: 'spring',
          stiffness: 160,
          damping: 16,
          mass: 1.2,
          delay: index * 0.12,
        },
        top: {
          duration: 0.9,
          ease: ['easeOut', 'easeIn'],
          times: [0, 0.45, 1],
          delay: index * 0.12,
        },
        scale: {
          duration: 0.9,
          ease: ['easeOut', 'easeInOut'],
          times: [0, 0.3, 1],
          delay: index * 0.12,
        },
        opacity: {
          duration: 0.2,
          delay: index * 0.12,
        },
      }}
      style={{
        position: 'fixed',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, left, top',
      }}
    >
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          background: '#ffffff',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03)',
          cursor: 'pointer',
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
        }}
        whileHover={{
          scale: 1.03,
          boxShadow: '0 20px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.02)',
          transition: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] },
        }}
      >
        <div
          style={{
            width: '100%',
            height: 230,
            overflow: 'hidden',
            backgroundColor: '#f5f5f7',
            flexShrink: 0,
          }}
        >
          <motion.img
            src={product.img}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        <div style={{ padding: '16px 20px' }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: '#86868b',
              marginBottom: 4,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}
          >
            {product.category}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: '#1d1d1f', margin: 0 }}>
              {product.name}
            </h3>
            <span style={{ fontSize: 15, fontWeight: 500, color: '#1d1d1f' }}>
              {product.price}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
