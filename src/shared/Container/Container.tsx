import { ReactNode } from 'react';

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = '' }: ContainerProps) {
  return <div className={`mx-auto w-[min(100%-72px,1200px)] max-[640px]:w-[min(100%-32px,1200px)] ${className}`.trim()}>{children}</div>;
}
