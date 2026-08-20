import React, { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  leftIcon,
  rightIcon,
  children,
  ...props
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cafe-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none select-none";

  const sizeStyles = {
    sm: "text-xs px-4 py-2 gap-1.5",
    md: "text-sm px-6 py-2.5 gap-2",
    lg: "text-base px-8 py-3.5 gap-2.5 font-semibold",
  };

  const variantStyles = {
    primary: "bg-cafe-700 hover:bg-cafe-600 text-white shadow-lg shadow-cafe-900/40 hover:shadow-cafe-700/30 hover:-translate-y-0.5 active:translate-y-0",
    secondary: "bg-surface-elevated hover:bg-cafe-900 text-cafe-100 border border-white/10 hover:border-cafe-500/40 hover:-translate-y-0.5 active:translate-y-0",
    gold: "bg-gradient-to-r from-cafe-500 via-cafe-400 to-gold-500 text-surface-dark font-semibold shadow-lg shadow-gold-500/20 hover:shadow-gold-500/35 hover:-translate-y-0.5 active:translate-y-0",
    outline: "bg-transparent border border-cafe-400/40 text-cafe-200 hover:bg-cafe-400/10 hover:border-cafe-400 hover:-translate-y-0.5 active:translate-y-0",
    ghost: "bg-transparent text-cafe-300 hover:text-white hover:bg-white/5",
  };

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : leftIcon ? (
        <span className="shrink-0">{leftIcon}</span>
      ) : null}
      <span>{children}</span>
      {!isLoading && rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </button>
  );
});

Button.displayName = 'Button';
