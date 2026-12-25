import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Reveal({
  children,
  delay = 0,
  variant = 'fade-up',
  className = '',
  as: Tag = 'div',
  threshold = 0.12,
}) {
  const { ref, isVisible } = useScrollReveal({ threshold });
  const variantClass = variant !== 'fade-up' ? `reveal--${variant}` : '';

  return (
    <Tag
      ref={ref}
      className={`reveal ${variantClass} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
