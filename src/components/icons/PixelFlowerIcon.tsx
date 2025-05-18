
import type { SVGProps } from 'react';

export function PixelFlowerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      stroke="none"
      shapeRendering="crispEdges"
      {...props}
      className={`w-6 h-6 ${props.className || ''}`}
    >
      <path d="M6 1H7V2H9V1H10V2H11V3H12V4H13V6H12V7H11V8H10V9H9V10H7V9H6V8H5V7H4V6H3V4H4V3H5V2H6V1Z" />
      <path fill="#FFD700" d="M7 4H9V5H10V6H9V7H7V6H6V5H7V4Z" /> {/* Center of flower */}
      <path d="M7 10H9V11H10V12H9V13H7V12H6V11H7V10Z" /> {/* Stem base */}
      <path d="M7 13H9V14H8V15H7V13Z" /> {/* Stem continuation */}
    </svg>
  );
}
