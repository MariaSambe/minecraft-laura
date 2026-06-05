import React from 'react';
import { Card } from '@/components/ui/card';

/**
 * Componente Card com animações suaves de entrada
 * Cria um efeito de fade-in e slide-up ao aparecer
 */

interface AnimatedCardProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({ 
  children, 
  delay = 0,
  className = ''
}) => {
  return (
    <div
      style={{
        animation: `slideUp 0.5s ease-out forwards`,
        animationDelay: `${delay}ms`,
        opacity: 0,
      }}
      className={className}
    >
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      {children}
    </div>
  );
};
