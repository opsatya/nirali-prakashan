import { gsap } from 'gsap';

// Hero section book cards animation
export const animateHeroBooks = (elements) => {
  gsap.fromTo(
    elements,
    { 
      y: 50, 
      opacity: 0,
      rotateY: -15,
      transformOrigin: "left center"
    },
    { 
      y: 0, 
      opacity: 1, 
      rotateY: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "power3.out" 
    }
  );
};

// Page fade in animation
export const pageEnterAnimation = (element) => {
  gsap.fromTo(
    element,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
  );
};

// Book cover hover effect
export const bookCoverHover = (element, isHovering) => {
  gsap.to(element, {
    rotateY: isHovering ? 15 : 0,
    scale: isHovering ? 1.05 : 1,
    boxShadow: isHovering ? "0 20px 25px rgba(0,0,0,0.15)" : "0 5px 15px rgba(0,0,0,0.1)",
    duration: 0.4,
    ease: "power2.out"
  });
};

// Category navigation animation
export const animateCategoryNav = (elements) => {
  gsap.fromTo(
    elements,
    { x: -20, opacity: 0 },
    { x: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: "power2.out" }
  );
};

// Section reveal animation
export const revealSection = (element) => {
  gsap.fromTo(
    element,
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
  );
};

// Cart add animation
export const animateAddToCart = (element) => {
  gsap.fromTo(
    element,
    { scale: 0, opacity: 0 },
    { 
      scale: 1, 
      opacity: 1, 
      duration: 0.5, 
      ease: "back.out(1.7)",
      onComplete: () => {
        gsap.to(element, { 
          scale: 0, 
          opacity: 0, 
          delay: 1,
          duration: 0.3
        });
      }
    }
  );
};

// Book flip animation
export const flipBook = (element) => {
  gsap.to(element, {
    rotateY: 180,
    duration: 1,
    ease: "power2.inOut",
    onComplete: () => {
      gsap.to(element, {
        rotateY: 0,
        delay: 0.5,
        duration: 1,
        ease: "power2.inOut"
      });
    }
  });
};

// Staggered list animation
export const animateList = (elements, delay = 0) => {
  gsap.fromTo(
    elements,
    { y: 20, opacity: 0 },
    { 
      y: 0, 
      opacity: 1, 
      stagger: 0.1, 
      delay: delay,
      duration: 0.5, 
      ease: "power2.out" 
    }
  );
};

// Simple fade animation
export const fadeIn = (element, delay = 0) => {
  gsap.fromTo(
    element,
    { opacity: 0 },
    { opacity: 1, duration: 0.5, delay: delay, ease: "power2.out" }
  );
};

// Simple fade out
export const fadeOut = (element) => {
  gsap.to(element, { opacity: 0, duration: 0.3, ease: "power2.in" });
};