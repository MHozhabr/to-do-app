
import type { SVGProps } from 'react';

interface PixelStarIconProps extends SVGProps<SVGSVGElement> {
  color?: string;
}

export function PixelStarIcon({ color = 'currentColor', ...props }: PixelStarIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill={color}
      stroke="none"
      shapeRendering="crispEdges"
      {...props}
      className={`w-5 h-5 ${props.className || ''}`}
    >
      <path d="M8 1L10 5L14 5L11 8L12 12L8 10L4 12L5 8L2 5L6 5L8 1Z" />
    </svg>
  );
}
