import type { ReactNode } from 'react';

interface TaskMarkProps {
  readonly size?: number;
  readonly className?: string;
}

export function TaskMark({ size = 22, className }: TaskMarkProps): ReactNode {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 6h13M10.5 6v12M14 15.5l2.5 2.5L21 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
