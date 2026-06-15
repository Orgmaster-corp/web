import { AnchorHTMLAttributes, ReactNode } from 'react';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
};

export function Button({ children, className = '', variant = 'primary', ...props }: ButtonProps) {
  const base =
    'relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full px-[22px] text-[0.78rem] font-bold leading-none tracking-[0.08em] no-underline transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6580ff]';
  const variants = {
    primary:
      'border border-white/90 bg-white/65 text-[#151c2c] shadow-[0_18px_48px_rgba(112,137,190,0.22),inset_0_1px_0_rgba(255,255,255,0.96)] backdrop-blur-[22px]',
    ghost:
      'border border-white/70 bg-white/45 text-[#151c2c] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-[20px] hover:border-[#7d93ff]/50 hover:text-[#6580ff]',
  };

  return (
    <a className={`${base} ${variants[variant]} ${className}`.trim()} {...props}>
      <span>{children}</span>
    </a>
  );
}
