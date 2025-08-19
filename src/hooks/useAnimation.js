import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const useAnimation = (selector, animationProps, dependencies = []) => {
  const animationRef = useRef(null);
  
  useEffect(() => {
    if (!selector) return;
    
    const targets = document.querySelectorAll(selector);
    
    if (targets.length === 0) return;
    
    animationRef.current = gsap.to(targets, {
      ...animationProps,
      scrollTrigger: animationProps.scrollTrigger ? {
        ...animationProps.scrollTrigger,
        trigger: animationProps.scrollTrigger.trigger || targets[0],
      } : undefined
    });
    
    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, dependencies);
  
  return animationRef;
};

export const useParallaxAnimation = (selector, strength = 30, dependencies = []) => {
  return useAnimation(
    selector,
    {
      y: (i, target) => {
        const offset = parseFloat(target.getAttribute('data-offset') || '0');
        return `${strength * (offset || 1)}%`;
      },
      ease: 'none',
      scrollTrigger: {
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    },
    dependencies
  );
};

export const useFadeInAnimation = (selector, staggerDelay = 0.1, dependencies = []) => {
  return useAnimation(
    selector,
    {
      opacity: 1,
      y: 0,
      stagger: staggerDelay,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        start: 'top bottom-=100',
        toggleActions: 'play none none reverse'
      }
    },
    dependencies
  );
};