'use client';

import { useRef, useEffect } from 'react';
import clsx from 'clsx';

const Card = ({
  children,
  className = '',
  variant = 'default',
  tilt = true,
  glow = false,
  hover = true,
  ...props
}) => {
  const cardRef = useRef(null);

  useEffect(() => {
    if (!tilt || !cardRef.current) return;

    const card = cardRef.current;
    let isHovering = false;

    const handleMouseMove = (e) => {
      if (!isHovering) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseEnter = () => {
      isHovering = true;
      card.style.transition = 'transform 0.1s ease-out';
    };

    const handleMouseLeave = () => {
      isHovering = false;
      card.style.transition = 'transform 0.3s ease-out';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [tilt]);

  const baseClasses = 'relative rounded-xl transition-all duration-300';

  const variants = {
    default: 'bg-gray-800 border border-white/10',
    glass: 'glass border border-white/20',
    gradient: 'bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10',
    glow: 'bg-gray-800 border border-blue-500/30 shadow-lg shadow-blue-500/20',
  };

  const hoverEffects = hover ? 'hover:border-white/20 hover:shadow-xl' : '';
  const glowEffect = glow ? 'glow' : '';

  return (
    <div
      ref={cardRef}
      className={clsx(
        baseClasses,
        variants[variant],
        hoverEffects,
        glowEffect,
        className
      )}
      {...props}
    >
      {/* Shine effect overlay */}
      {hover && (
        <div className="absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>
        </div>
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default Card;
