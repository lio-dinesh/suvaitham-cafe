import React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gold' | 'surface' | 'outline' | 'dietary' | 'veg' | 'nonveg' | 'egg';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'surface',
  size = 'md',
  children,
  ...props
}) => {
  const baseStyles = "inline-flex items-center font-medium uppercase tracking-wider rounded-full select-none";

  const sizeStyles = {
    sm: "text-[10px] px-2.5 py-0.5 gap-1",
    md: "text-xs px-3 py-1 gap-1.5",
  };

  const variantStyles = {
    gold: "bg-copper-500/15 text-copper-300 border border-copper-400/30",
    surface: "bg-white/5 text-cafe-200 border border-white/10",
    outline: "border border-copper-400/40 text-copper-300 bg-transparent",
    dietary: "bg-emerald-950/40 text-emerald-300 border border-emerald-500/30",
    veg: "bg-emerald-950/50 text-emerald-400 border border-emerald-500/40",
    nonveg: "bg-red-950/50 text-red-400 border border-red-500/40",
    egg: "bg-amber-950/50 text-amber-300 border border-amber-500/40",
  };

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
};

export const FoodTypeDot: React.FC<{ type: 'Veg' | 'Non-Veg' | 'Egg' | 'Beverage'; className?: string }> = ({
  type,
  className
}) => {
  const configs = {
    Veg: {
      border: "border-emerald-500",
      dot: "bg-emerald-500",
      label: "Pure Veg"
    },
    'Non-Veg': {
      border: "border-rose-500",
      dot: "bg-rose-500",
      label: "Non-Veg"
    },
    Egg: {
      border: "border-amber-400",
      dot: "bg-amber-400",
      label: "Contains Egg"
    },
    Beverage: {
      border: "border-copper-400",
      dot: "bg-copper-400",
      label: "Beverage & Brew"
    }
  };

  const config = configs[type] || configs.Veg;

  return (
    <div
      className={cn("w-4 h-4 rounded-sm border bg-espresso-950/90 flex items-center justify-center shrink-0 shadow-sm", config.border, className)}
      title={config.label}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} />
    </div>
  );
};
