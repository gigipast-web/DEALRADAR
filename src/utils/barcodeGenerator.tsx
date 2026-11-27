import React from 'react';

/**
 * Generates an authentic SVG barcode based on any input number string.
 * Renders crisp, laser-sharp bars with variable widths and readable numbers below.
 */
export function SvgBarcode({
  value,
  width = 240,
  height = 70,
  className = '',
  showText = true,
}: {
  value: string;
  width?: number;
  height?: number;
  className?: string;
  showText?: boolean;
}) {
  // Deterministic bar widths based on hash of the value
  const digits = (value || '3017620422003').replace(/\s+/g, '');
  const barPattern: number[] = [];
  
  // Guard bars at start
  barPattern.push(2, 1, 2);
  
  for (let i = 0; i < digits.length; i++) {
    const code = digits.charCodeAt(i);
    barPattern.push((code % 3) + 1);
    barPattern.push(((code * 2) % 2) + 1);
    barPattern.push(((code * 3) % 3) + 1);
  }
  
  // Center separator
  barPattern.push(1, 2, 1, 2, 1);
  
  for (let i = 0; i < digits.length; i++) {
    const code = digits.charCodeAt(digits.length - 1 - i);
    barPattern.push(((code * 2) % 3) + 1);
    barPattern.push((code % 2) + 1);
  }
  
  // Guard bars at end
  barPattern.push(2, 1, 2);

  const totalUnits = barPattern.reduce((acc, curr) => acc + curr, 0);
  const barHeight = showText ? height - 18 : height;

  let currentX = 10;
  const unitWidth = (width - 20) / totalUnits;

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto max-w-full"
        style={{ shapeRendering: 'crispEdges' }}
      >
        <rect width={width} height={height} fill="#ffffff" rx={4} />
        {barPattern.map((unit, idx) => {
          const isBar = idx % 2 === 0;
          const barW = unit * unitWidth;
          const rect = isBar ? (
            <rect
              key={idx}
              x={currentX}
              y={6}
              width={barW}
              height={barHeight}
              fill="#09090b"
            />
          ) : null;
          currentX += barW;
          return rect;
        })}
        {showText && (
          <text
            x={width / 2}
            y={height - 4}
            textAnchor="middle"
            fill="#27272a"
            fontSize="11"
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="3"
            fontWeight="600"
          >
            {digits}
          </text>
        )}
      </svg>
    </div>
  );
}

/**
 * Triggers web haptic feedback if available (navigator.vibrate)
 */
export function triggerHaptic(pattern: number | number[] = [40, 60, 40]) {
  try {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore unsupported
  }
}
