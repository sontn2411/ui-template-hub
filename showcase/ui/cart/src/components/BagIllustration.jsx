import { motion } from 'framer-motion';

const SPRING_TRANSITION = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
};

export function BagIllustration({ size = 120, openAmount = 0, items = [] }) {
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
    >
      <ellipse
        cx="110"
        cy="250"
        rx="90"
        ry="18"
        fill="rgba(0,0,0,0.15)"
        style={{ filter: 'blur(6px)' }}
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
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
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
                initial={{ opacity: 0, y: 30, scale: 0.5 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={SPRING_TRANSITION}
                style={{
                  position: 'absolute',
                  top,
                  left,
                  marginLeft: '-32px',
                  marginTop: '-32px',
                  width: '65px',
                  height: '65px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  border: '2px solid white',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                  zIndex: index,
                  transform: `rotate(${rotate}deg)`,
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
          points: `${stripeLeftX},${stripeLeftY} ${stripeRightX},${stripeRightY} 42.050000000000004,226.75 24.95,222.25`,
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

      <path
        d="M 79 125 Q 85 125 85 119 Q 85 125 91 125 Q 85 125 85 131 Q 85 125 79 125 Z"
        fill="#f59e0b"
      />
      <path
        d="M 159 130 Q 165 130 165 124 Q 165 130 171 130 Q 165 130 165 136 Q 165 130 159 130 Z"
        fill="#f59e0b"
      />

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
