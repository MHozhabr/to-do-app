
import type { SVGProps } from 'react';

export function PixelHeartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      stroke="none" // Use fill for pixel art typically
      shapeRendering="crispEdges" // Ensures sharp pixel edges
      {...props}
      className={`w-6 h-6 ${props.className || ''}`}
    >
      <path d="M4 1H5V2H6V3H7V4H9V3H10V2H11V1H12V2H13V3H14V5H15V8H14V10H13V11H12V12H11V13H10V14H6V13H5V12H4V11H3V10H2V8H1V5H2V3H3V2H4V1Z" />
    </svg>
  );
}
