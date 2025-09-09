'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: 'fade-in' | 'slide-in-left' | 'slide-in-right' | 'scale-in' | 'bounce-in';
  delay?: number;
  threshold?: number;
  triggerOnce?: boolean;
}

export default function AnimatedSection({
  children,
  className = '',
  animation = 'fade-in',
  delay = 0,
  threshold = 0.1,
  triggerOnce = true,
}: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setTimeout(() => {
            setIsVisible(true);
            if (triggerOnce) {
              setHasAnimated(true);
            }
          }, delay);
        } else if (!entry.isIntersecting && !triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(section);

    return () => {
      observer.unobserve(section);
    };
  }, [delay, threshold, triggerOnce, hasAnimated, children]);

  const getAnimationClass = () => {
    const baseClass = 'transition-all duration-700 ease-out';
    const visibleClass = isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95';

    switch (animation) {
      case 'slide-in-left':
        return `${baseClass} ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`;
      case 'slide-in-right':
        return `${baseClass} ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`;
      case 'scale-in':
        return `${baseClass} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`;
      case 'bounce-in':
        return `${baseClass} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'} ${
          isVisible ? 'animate-bounce' : ''
        }`;
      default:
        return `${baseClass} ${visibleClass}`;
    }
  };

  return (
    <div
      ref={sectionRef}
      className={`${getAnimationClass()} ${className}`}
    >
      {children}
    </div>
  );
}

// Staggered animation component for lists
interface StaggeredListProps {
  children: ReactNode[];
  className?: string;
  itemClassName?: string;
  staggerDelay?: number;
  animation?: 'fade-in' | 'slide-in-left' | 'slide-in-right' | 'scale-in';
}

export function StaggeredList({
  children,
  className = '',
  itemClassName = '',
  staggerDelay = 100,
  animation = 'fade-in',
}: StaggeredListProps) {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Trigger staggered animation for all items
          children.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems(prev => new Set([...prev, index]));
            }, index * staggerDelay);
          });
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);

    return () => {
      observer.unobserve(container);
    };
  }, [children.length, staggerDelay, children]);

  const getItemAnimationClass = (index: number) => {
    const baseClass = 'transition-all duration-700 ease-out';
    const isVisible = visibleItems.has(index);

    switch (animation) {
      case 'slide-in-left':
        return `${baseClass} ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`;
      case 'slide-in-right':
        return `${baseClass} ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`;
      case 'scale-in':
        return `${baseClass} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`;
      default:
        return `${baseClass} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;
    }
  };

  return (
    <div ref={containerRef} className={className}>
      {children.map((child, index) => (
        <div
          key={index}
          className={`${getItemAnimationClass(index)} ${itemClassName}`}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
