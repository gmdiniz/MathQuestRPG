import React, { useId } from 'react';
import Svg, { Defs, ClipPath, Path, Rect, Line, Ellipse } from 'react-native-svg';

interface HeartLifeProps {
  lives?: number;
  max?: number;
  size?: number;
}

export function HeartLife({ lives = 3, max = 4, size = 56 }: HeartLifeProps) {
  const id = useId().replace(/:/g, '');
  const w = size;
  const h = size;
  const segW = (w * 0.78) / max;
  const startX = w * 0.11;

  const heartD = [
    `M${w / 2} ${h * 0.92}`,
    `C${w * 0.2} ${h * 0.7},${w * 0.05} ${h * 0.45},${w * 0.18} ${h * 0.25}`,
    `C${w * 0.3} ${h * 0.1},${w * 0.45} ${h * 0.18},${w / 2} ${h * 0.32}`,
    `C${w * 0.55} ${h * 0.18},${w * 0.7} ${h * 0.1},${w * 0.82} ${h * 0.25}`,
    `C${w * 0.95} ${h * 0.45},${w * 0.8} ${h * 0.7},${w / 2} ${h * 0.92} Z`,
  ].join(' ');

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${w} ${h}`}>
      <Defs>
        <ClipPath id={id}>
          <Path d={heartD} />
        </ClipPath>
      </Defs>

      {/* Heart shape base */}
      <Path d={heartD} fill="#F8E0E0" stroke="#A53030" strokeWidth="2" />

      {/* Segments */}
      {Array.from({ length: max }).map((_, i) => (
        <Rect
          key={i}
          x={startX + i * segW}
          y={h * 0.18}
          width={segW - 1}
          height={h * 0.65}
          fill={i < lives ? '#C64545' : '#3D2E5C'}
          opacity={i < lives ? 1 : 0.18}
          clipPath={`url(#${id})`}
        />
      ))}

      {/* Divider lines */}
      {Array.from({ length: max - 1 }).map((_, i) => (
        <Line
          key={i}
          x1={startX + (i + 1) * segW - 0.5}
          y1={h * 0.18}
          x2={startX + (i + 1) * segW - 0.5}
          y2={h * 0.85}
          stroke="#A53030"
          strokeWidth="1"
          opacity={0.6}
          clipPath={`url(#${id})`}
        />
      ))}

      {/* Shine */}
      <Ellipse
        cx={w * 0.35}
        cy={h * 0.35}
        rx={w * 0.08}
        ry={h * 0.05}
        fill="#fff"
        opacity={0.45}
      />
    </Svg>
  );
}
