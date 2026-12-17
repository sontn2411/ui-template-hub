"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CircleCheck, Zap } from "lucide-react";

interface Product {
  id: number;
  name: string;
  weight: string;
  price: string;
  time: string;
  image: string;
}

interface FlyingItem {
  id: number;
  productId: number;
  image: string;
  startX: number;
  startY: number;
  width: number;
  height: number;
  endX: number;
  endY: number;
  fullProduct: Product;
}

interface BagItem {
  id: number;
  image: string;
}

interface GroupedCartItem extends Product {
  quantity: number;
}

interface CartDemoProps {
  isThumbnail?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Tropicana Orange Juice",
    weight: "1 L",
    price: "₹120",
    time: "8 MINS",
    image:
      "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    name: "Real Mixed Fruit Juice",
    weight: "1 L",
    price: "₹99",
    time: "8 MINS",
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=600",
  },
];

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 300,
  damping: 20,
};

function groupCartItems(cartProducts: Product[]): GroupedCartItem[] {
  const grouped = cartProducts.reduce<Record<number, GroupedCartItem>>((acc, product) => {
    if (acc[product.id]) {
      acc[product.id].quantity += 1;
    } else {
      acc[product.id] = { ...product, quantity: 1 };
    }
    return acc;
  }, {});

  return Object.values(grouped);
}

function calculateCartTotal(items: GroupedCartItem[]): number {
  return items.reduce(
    (total, item) => total + parseInt(item.price.replace("₹", ""), 10) * item.quantity,
    0
  );
}

function BagIllustration({
  size = 120,
  openAmount = 0,
  items = [],
}: {
  size?: number;
  openAmount?: number;
  items?: BagItem[];
}) {
  const effectiveOpen = Math.min(openAmount, 6);
  const shiftX = effectiveOpen * 8;
  const shiftY = effectiveOpen * 6;

  const backTopLeftX = 38 - shiftX;
  const backTopLeftY = 91 - shiftY;
  const backTopRightX = 172 - shiftX;
  const backTopRightY = 64 - shiftY;

  const stripeLeftX = backTopLeftX + (58 - backTopLeftX) * 0.35;
  const stripeLeftY = backTopLeftY + (95 - backTopLeftY) * 0.35;
  const stripeRightX = backTopLeftX + (58 - backTopLeftX) * 0.65;
  const stripeRightY = backTopLeftY + (95 - backTopLeftY) * 0.65;

  const foldMidX = backTopLeftX + (58 - backTopLeftX) / 2;
  const foldMidY = backTopLeftY + (95 - backTopLeftY) / 2;
  const creaseCenterX = (backTopLeftX + 58 + 5 + 62) / 4;
  const creaseCenterY = (backTopLeftY + 95 + 217 + 232) / 4;

  const innerShadowX = backTopLeftX + (backTopRightX - backTopLeftX) / 2;
  const innerShadowY = backTopLeftY + (backTopRightY - backTopLeftY) / 2;

  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="-20 -40 240 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse
        cx="110"
        cy="250"
        rx="90"
        ry="18"
        fill="rgba(0,0,0,0.15)"
        style={{ filter: "blur(6px)" }}
      />

      <motion.g animate={{ x: -shiftX, y: -shiftY }} transition={SPRING_TRANSITION}>
        <path
          d="M 52 79 C 47 44, 39 4, 65 4 C 85 4, 79 39, 77 69"
          fill="none"
          stroke="#2a2a2a"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 52 79 C 47 44, 39 4, 65 4 C 85 4, 79 39, 77 69"
          fill="none"
          stroke="#d4c4a0"
          strokeWidth="2.5"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
      </motion.g>

      <motion.polygon
        animate={{
          points: `${backTopLeftX},${backTopLeftY} 58,95 192,68 ${backTopRightX},${backTopRightY}`,
        }}
        transition={SPRING_TRANSITION}
        fill="#d4c4a0"
        stroke="#2a2a2a"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      <motion.polygon
        animate={{
          points: `${innerShadowX},${innerShadowY} 125,81.5 192,68 ${backTopRightX},${backTopRightY}`,
        }}
        transition={SPRING_TRANSITION}
        fill="rgba(0,0,0,0.08)"
      />

      <motion.g
        animate={{ x: backTopLeftX + 12, y: backTopLeftY - 10 }}
        transition={SPRING_TRANSITION}
      >
        <g transform="rotate(-12)">
          <path
            d="M 0 0 L 26 0 L 26 40 L 23 37 L 20 40 L 17 37 L 14 40 L 11 37 L 8 40 L 5 37 L 2 40 Z"
            fill="#ffffff"
            stroke="#2a2a2a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="6" y1="8" x2="20" y2="8" stroke="#2a2a2a" strokeWidth="2" strokeLinecap="round" />
          <line x1="6" y1="16" x2="15" y2="16" stroke="#2a2a2a" strokeWidth="2" strokeLinecap="round" />
          <line
            x1="6"
            y1="24"
            x2="20"
            y2="24"
            stroke="#10b981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 3"
          />
        </g>
      </motion.g>

      <foreignObject x="-20" y="-40" width="220" height="280">
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {items.map((item, index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            const offsetX = col * 40 + row * 15;
            const offsetY = row * -25 + col * -5;
            const rotate = index % 3 === 0 ? -5 : index % 3 === 1 ? 4 : -2;
            const left = 95 + offsetX;
            const top = backTopLeftY + 45 + offsetY;

            return (
              <motion.img
                key={item.id}
                src={item.image}
                alt=""
                initial={{ opacity: 0, y: 30, scale: 0.5, rotate }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate }}
                transition={SPRING_TRANSITION}
                style={{
                  position: "absolute",
                  top,
                  left,
                  marginLeft: "-32px",
                  marginTop: "-32px",
                  width: "65px",
                  height: "65px",
                  objectFit: "cover",
                  borderRadius: "6px",
                  border: "2px solid white",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                  zIndex: index,
                }}
              />
            );
          })}
        </div>
      </foreignObject>

      <motion.polygon
        animate={{ points: `${backTopLeftX},${backTopLeftY} 58,95 62,232 5,217` }}
        transition={SPRING_TRANSITION}
        fill="#e8d5b4"
        stroke="#2a2a2a"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      <motion.polygon
        animate={{
          points: `${stripeLeftX},${stripeLeftY} ${stripeRightX},${stripeRightY} 42.05,226.75 24.95,222.25`,
        }}
        transition={SPRING_TRANSITION}
        fill="#10b981"
        stroke="#2a2a2a"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      <motion.polygon
        animate={{
          points: `${backTopLeftX},${backTopLeftY} ${foldMidX},${foldMidY} ${creaseCenterX},${creaseCenterY} 5,217`,
        }}
        transition={SPRING_TRANSITION}
        fill="rgba(0,0,0,0.06)"
      />

      <motion.polyline
        animate={{ points: `${foldMidX},${foldMidY} ${creaseCenterX},${creaseCenterY} 5,217` }}
        transition={SPRING_TRANSITION}
        fill="none"
        stroke="rgba(0,0,0,0.15)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      <motion.polyline
        animate={{ points: `${creaseCenterX},${creaseCenterY} 62,232` }}
        transition={SPRING_TRANSITION}
        fill="none"
        stroke="rgba(0,0,0,0.15)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      <polygon
        points="58,95 192,68 198,208 62,232"
        fill="#f5e6ca"
        stroke="#2a2a2a"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      <motion.polyline
        animate={{ points: `${backTopLeftX},${backTopLeftY} 58,95 192,68` }}
        transition={SPRING_TRANSITION}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        opacity="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <line
        x1="62"
        y1="99"
        x2="66"
        y2="228"
        stroke="#ffffff"
        strokeWidth="3"
        opacity="0.6"
        strokeLinecap="round"
      />

      <polygon
        points="110,84.5 140,78.5 145,217 115,223"
        fill="#10b981"
        stroke="#2a2a2a"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      <g transform="translate(133, 105) rotate(88)">
        <text
          fill="#ffffff"
          fontSize="13"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          letterSpacing="2.5"
          opacity="0.9"
        >
          10 MIN
        </text>
      </g>

      <line x1="58" y1="106" x2="192" y2="80" stroke="#2a2a2a" strokeWidth="3" strokeLinecap="round" />

      <motion.line
        animate={{ x1: backTopLeftX, y1: backTopLeftY + 11 }}
        x2="58"
        y2="106"
        transition={SPRING_TRANSITION}
        stroke="#2a2a2a"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <circle cx="127" cy="150" r="22" fill="#ffffff" stroke="#2a2a2a" strokeWidth="3.5" />
      <path
        d="M 130 135 L 118 152 L 127 152 L 125 165 L 137 147 L 128 147 Z"
        fill="#f59e0b"
        stroke="#2a2a2a"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      <g transform="translate(162, 185) rotate(-10)">
        <rect x="0" y="0" width="22" height="26" fill="#ffffff" stroke="#2a2a2a" strokeWidth="2.5" rx="2" />
        <line x1="5" y1="5" x2="5" y2="21" stroke="#2a2a2a" strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="5" x2="10" y2="21" stroke="#2a2a2a" strokeWidth="3" strokeLinecap="round" />
        <line x1="16" y1="5" x2="16" y2="21" stroke="#2a2a2a" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      <path d="M 79 125 Q 85 125 85 119 Q 85 125 91 125 Q 85 125 85 131 Q 85 125 79 125 Z" fill="#f59e0b" />
      <path d="M 159 130 Q 165 130 165 124 Q 165 130 171 130 Q 165 130 165 136 Q 165 130 159 130 Z" fill="#f59e0b" />

      <path
        d="M 120 78 C 115 40, 108 -10, 138 -10 C 162 -10, 155 40, 150 72"
        fill="none"
        stroke="#2a2a2a"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M 120 78 C 115 40, 108 -10, 138 -10 C 162 -10, 155 40, 150 72"
        fill="none"
        stroke="#f5e6ca"
        strokeWidth="2.5"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />

      <circle cx="120" cy="78" r="4.5" fill="#2a2a2a" />
      <circle cx="150" cy="72" r="4.5" fill="#2a2a2a" />
      <path d="M 148 20 C 158 35, 158 50, 172 65" fill="none" stroke="#2a2a2a" strokeWidth="2" />

      <g transform="translate(172, 65) rotate(15)">
        <polygon
          points="0,5 5,0 20,0 20,25 0,25"
          fill="#f5e6ca"
          stroke="#2a2a2a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="5" cy="5" r="1.5" fill="#2a2a2a" />
        <line x1="8" y1="12" x2="16" y2="12" stroke="#2a2a2a" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="6" y1="18" x2="16" y2="18" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const CART_CSS = `
.cart-stage {
  position: relative;
  flex: 1;
  width: 100%;
  min-height: 100%;
  background-color: #f5f5f7;
  color: #1a1a2e;
  font-family: 'Inter', system-ui, sans-serif;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.cart-stage *,
.cart-stage *::before,
.cart-stage *::after {
  box-sizing: border-box;
}

.cart-stage .cart-container {
  min-height: 100%;
  padding: 2rem 1.5rem;
  max-width: 900px;
  margin: 0 auto;
  position: relative;
}

.cart-stage .section-title {
  font-size: 1.6rem;
  font-weight: 800;
  color: #1a1a2e;
  margin: 0 0 1.5rem;
  letter-spacing: -0.3px;
}

.cart-stage .products-grid {
  display: grid;
  grid-template-columns: repeat(2, 180px);
  gap: 0.75rem;
  justify-content: start;
}

.cart-stage .product-card {
  background: #ffffff;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  cursor: default;
  position: relative;
}

.cart-stage .image-container {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 6px;
  overflow: hidden;
  background: #fafafa;
}

.cart-stage .product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.cart-stage .delivery-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.7rem;
  font-weight: 600;
  color: #555;
  background: #f0f0f0;
  padding: 3px 8px;
  border-radius: 6px;
  width: fit-content;
}

.cart-stage .product-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.cart-stage .product-title {
  font-size: 0.72rem;
  font-weight: 600;
  color: #1a1a2e;
  line-height: 1.25;
  margin: 0;
}

.cart-stage .product-weight {
  font-size: 0.65rem;
  color: #888;
  font-weight: 400;
}

.cart-stage .product-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 0.25rem;
}

.cart-stage .product-price {
  font-size: 0.8rem;
  font-weight: 700;
  color: #1a1a2e;
}

.cart-stage .add-btn {
  background: #fff;
  color: #0d9e4f;
  border: 1.5px solid #0d9e4f;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.cart-stage .floating-bag {
  position: fixed;
  top: 50%;
  left: 68%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  z-index: 40;
  filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.15));
  background: none;
  border: none;
  padding: 0;
}

.cart-stage.is-thumbnail .floating-bag {
  position: absolute;
}

.cart-stage .bag-badge {
  position: absolute;
  top: 8px;
  right: -2px;
  background: #e74c3c;
  color: #fff;
  font-size: 0.7rem;
  font-weight: 800;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 2px 8px rgba(231, 76, 60, 0.4);
}

.cart-stage .bag-label {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a2e;
  letter-spacing: 1px;
  margin-top: 2px;
  margin-left: 20px;
}

.cart-stage .flying-item {
  position: fixed;
  z-index: 50;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
  pointer-events: none;
  background: #fff;
  object-fit: cover;
}

.cart-stage .cart-page {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: #f8f9fa;
  z-index: 55;
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
}

.cart-stage .cart-header {
  display: flex;
  align-items: center;
  padding: 1.5rem;
  background: #ffffff;
  border-bottom: 1px solid #e8e8e8;
  gap: 1rem;
}

.cart-stage .back-btn {
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1a1a2e;
  padding: 0.25rem;
}

.cart-stage .cart-title {
  font-size: 1.4rem;
  font-weight: 800;
  color: #1a1a2e;
  margin: 0;
}

.cart-stage .cart-content {
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
}

.cart-stage .empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #888;
  gap: 0.5rem;
}

.cart-stage .empty-cart h2 {
  color: #1a1a2e;
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.cart-stage .empty-cart p {
  margin: 0;
}

.cart-stage .cart-items-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 720px;
  margin: 0 auto;
}

.cart-stage .cart-item-row {
  display: flex;
  background: #ffffff;
  padding: 1rem;
  border-radius: 12px;
  gap: 1rem;
  border: 1px solid #e8e8e8;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
}

.cart-stage .cart-item-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  overflow: hidden;
  background: #fafafa;
  flex-shrink: 0;
}

.cart-stage .cart-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.cart-stage .cart-item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}

.cart-stage .cart-item-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0;
}

.cart-stage .cart-item-weight {
  font-size: 0.8rem;
  color: #888;
}

.cart-stage .cart-item-price-qty {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
}

.cart-stage .cart-item-price {
  font-weight: 800;
  color: #0d9e4f;
  font-size: 1rem;
}

.cart-stage .cart-item-qty {
  background: #f0f0f0;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #1a1a2e;
}

.cart-stage .cart-footer {
  background: #ffffff;
  padding: 1.5rem;
  border-top: 1px solid #e8e8e8;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.05);
}

.cart-stage .cart-footer-inner {
  max-width: 720px;
  margin: 0 auto;
}

.cart-stage .cart-total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: #555;
}

.cart-stage .total-amount {
  font-size: 1.4rem;
  font-weight: 900;
  color: #1a1a2e;
}

.cart-stage .checkout-btn {
  width: 100%;
  background: #0d9e4f;
  color: #ffffff;
  border: none;
  padding: 1rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 800;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: transform 0.1s ease;
}

.cart-stage .checkout-btn:active {
  transform: scale(0.97);
}
`;

export function CartDemo({ isThumbnail = false }: CartDemoProps) {
  const [cartCount, setCartCount] = useState(isThumbnail ? 2 : 0);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [bagItems, setBagItems] = useState<BagItem[]>(() =>
    isThumbnail ? PRODUCTS.map((p) => ({ id: p.id, image: p.image })) : []
  );
  const [cartProducts, setCartProducts] = useState<Product[]>([]);
  const [pendingOpen, setPendingOpen] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const bagRef = useRef<HTMLButtonElement>(null);
  const productImageRefs = useRef<Record<number, HTMLImageElement | null>>({});
  const nextIdRef = useRef(100);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const scheduleTimer = useCallback((fn: () => void, delayMs: number) => {
    const timer = setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== timer);
      fn();
    }, delayMs);
    timersRef.current.push(timer);
  }, []);

  const registerProductImage = useCallback(
    (productId: number) => (element: HTMLImageElement | null) => {
      productImageRefs.current[productId] = element;
    },
    []
  );

  const handleAddToCart = useCallback(
    (product: Product, event: MouseEvent<HTMLButtonElement>) => {
      const button = event.currentTarget;
      button.style.pointerEvents = "none";
      scheduleTimer(() => {
        button.style.pointerEvents = "auto";
      }, 1000);

      const imageEl = productImageRefs.current[product.id];
      const bagEl = bagRef.current;

      if (imageEl && bagEl) {
        const imageRect = imageEl.getBoundingClientRect();
        const bagRect = bagEl.getBoundingClientRect();

        imageEl.style.opacity = "0";
        imageEl.style.transition = "opacity 0.08s ease-out";

        const id = nextIdRef.current++;
        const newFlyingItem: FlyingItem = {
          id,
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
        scheduleTimer(() => {
          setPendingOpen((prev) => prev + 1);
        }, 650);
      } else {
        setCartCount((prev) => prev + 1);
        setCartProducts((prev) => [...prev, product]);
      }
    },
    [scheduleTimer]
  );

  const handleFlyingComplete = useCallback((flyingItem: FlyingItem) => {
    setFlyingItems((prev) => prev.filter((item) => item.id !== flyingItem.id));
    setPendingOpen((prev) => prev - 1);
    setCartCount((prev) => prev + 1);
    setBagItems((prev) =>
      [...prev, { id: nextIdRef.current++, image: flyingItem.image }].slice(-3)
    );
    setCartProducts((prev) => [...prev, flyingItem.fullProduct]);

    const imageEl = productImageRefs.current[flyingItem.productId];
    if (imageEl) {
      imageEl.style.transition = "opacity 0.4s ease-in 0.15s";
      imageEl.style.opacity = "1";
    }

    if (bagRef.current) {
      bagRef.current.animate(
        [
          { transform: "translate(-50%, -50%) scale(1)" },
          { transform: "translate(-50%, -50%) scale(1.25)" },
          { transform: "translate(-50%, -50%) scale(0.95)" },
          { transform: "translate(-50%, -50%) scale(1)" },
        ],
        {
          duration: 400,
          easing: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        }
      );
    }
  }, []);

  const handleCheckout = useCallback(() => {
    setOrderPlaced(true);
    setCartProducts([]);
    setBagItems([]);
    setCartCount(0);
    scheduleTimer(() => {
      setOrderPlaced(false);
      setIsCartOpen(false);
    }, 1600);
  }, [scheduleTimer]);

  const groupedItems = useMemo(() => groupCartItems(cartProducts), [cartProducts]);
  const total = useMemo(() => calculateCartTotal(groupedItems), [groupedItems]);

  return (
    <div className={`cart-stage${isThumbnail ? " is-thumbnail" : ""}`}>
      <style>{CART_CSS}</style>

      <div className="cart-container">
        <h1 className="section-title">Popular Products</h1>

        <div className="products-grid">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              className="product-card"
              initial={isThumbnail ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="image-container">
                <motion.img
                  ref={registerProductImage(product.id)}
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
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
                  type="button"
                  className="add-btn"
                  onClick={(event) => handleAddToCart(product, event)}
                  whileTap={{ scale: 0.92 }}
                >
                  ADD
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          ref={bagRef}
          type="button"
          className="floating-bag"
          style={{ x: "-50%", y: "-50%" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setOrderPlaced(false);
            setIsCartOpen(true);
          }}
          aria-label="Open cart bag"
        >
          <BagIllustration size={110} openAmount={cartCount + pendingOpen} items={bagItems} />
          <span className="bag-label">Bag</span>
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.div
                key={cartCount}
                className="bag-badge"
                initial={isThumbnail ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                {cartCount}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        <AnimatePresence>
          {flyingItems.map((item) => (
            <motion.img
              key={item.id}
              src={item.image}
              alt=""
              className="flying-item"
              initial={{
                x: item.startX,
                y: item.startY,
                width: item.width,
                height: item.height,
                opacity: 1,
                scale: 1,
              }}
              animate={{
                x: item.endX,
                y: [item.startY, item.startY - 80, item.endY],
                width: 38,
                height: 38,
                opacity: [1, 1, 0.9, 0],
                scale: [1, 0.7, 0.35],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.9,
                x: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 0.9, ease: "easeInOut", times: [0, 0.4, 1] },
                width: { duration: 0.9, ease: "easeInOut" },
                height: { duration: 0.9, ease: "easeInOut" },
                opacity: { duration: 0.9, times: [0, 0.3, 0.7, 1] },
                scale: { duration: 0.9, ease: "easeInOut", times: [0, 0.4, 1] },
              }}
              style={{ top: 0, left: 0, borderRadius: "12px" }}
              onAnimationComplete={() => handleFlyingComplete(item)}
            />
          ))}
        </AnimatePresence>

        <AnimatePresence>
          {isCartOpen && (
            <motion.div
              className="cart-page"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <div className="cart-header">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Back to products"
                >
                  <ArrowLeft size={24} />
                </button>
                <h1 className="cart-title">Your Cart</h1>
              </div>

              <div className="cart-content">
                {orderPlaced ? (
                  <div className="empty-cart">
                    <CircleCheck size={42} color="#0d9e4f" />
                    <h2>Order placed successfully!</h2>
                    <p>Your 10-minute delivery is on the way.</p>
                  </div>
                ) : groupedItems.length === 0 ? (
                  <div className="empty-cart">
                    <h2>Your bag is empty!</h2>
                    <p>Add some fresh items to get started.</p>
                  </div>
                ) : (
                  <div className="cart-items-list">
                    {groupedItems.map((item, index) => (
                      <motion.div
                        key={item.id}
                        className="cart-item-row"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="cart-item-image">
                          <motion.img src={item.image} alt={item.name} />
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

              {groupedItems.length > 0 && (
                <div className="cart-footer">
                  <div className="cart-footer-inner">
                    <div className="cart-total-row">
                      <span>Total to pay</span>
                      <span className="total-amount">₹{total}</span>
                    </div>
                    <button type="button" className="checkout-btn" onClick={handleCheckout}>
                      <span>Complete to Checkout</span>
                      <CircleCheck size={20} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default CartDemo;
