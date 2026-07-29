import type { ReactNode } from 'react';

export default function Float({
  children,
  className = '',
  duration = 6,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
}) {
  return (
    <div
      className={`float-anim ${className}`}
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
