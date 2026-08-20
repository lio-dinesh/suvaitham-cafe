import React from 'react';
import { cn } from '../../utils/cn';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className
}) => {
  const alignmentStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto'
  };

  return (
    <div className={cn("flex flex-col max-w-3xl mb-12 sm:mb-16", alignmentStyles[align], className)}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cafe-500/10 border border-cafe-500/20 mb-4 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-cafe-400 animate-pulse"></span>
          <span className="text-[11px] font-semibold tracking-widest text-cafe-300 uppercase font-sans">
            {eyebrow}
          </span>
        </div>
      )}
      
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-cafe-50 tracking-tight leading-tight mb-4">
        {title}
      </h2>

      {subtitle && (
        <p className="text-base sm:text-lg text-cafe-300/80 font-light leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}

      {/* Subtle gold decorative underline */}
      <div className={cn(
        "h-0.5 w-16 bg-gradient-to-r from-cafe-500 to-transparent mt-6 rounded-full",
        align === 'center' ? 'mx-auto from-transparent via-cafe-400 to-transparent w-24' : ''
      )} />
    </div>
  );
};
