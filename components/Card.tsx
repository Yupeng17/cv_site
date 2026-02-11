import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  style?: React.CSSProperties;
}

export default function Card({ children, className = '', hover = true, style }: CardProps) {
  return (
    <div
      className={`glass-premium rounded-2xl p-6 transition-all duration-500 border-glow ${
        hover ? 'hover:glass-strong hover:scale-[1.02] hover:shadow-2xl hover:-translate-y-1' : ''
      } ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
