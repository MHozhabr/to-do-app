
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface PixelHeaderProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
}

export function PixelHeader({ level = 1, children, className, ...props }: PixelHeaderProps) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  return (
    <Tag className={cn('pixel-font text-primary-foreground bg-primary p-2 rounded-md shadow-sm inline-block', className)} {...props}>
      {children}
    </Tag>
  );
}
