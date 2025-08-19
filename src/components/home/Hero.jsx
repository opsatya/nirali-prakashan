import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRefs = useRef([]);
  const timeoutRef = useRef(null);

  const heroSlides = [
    {
      id: 1,
      title: "Discover Your Next Favorite Book",
      subtitle: "Browse our curated selection of bestsellers and hidden gems",
      image: "/assets/images/hero/slide1.jpg",
      cta: "Explore Now",
      link: "/books"
    },
    {
      id: 2,
      title: "New Academic Textbooks",
      subtitle: "Find the latest editions for your studies with special student discounts",
      image: "/assets/images/hero/slide2.jpg",
      cta: "View Textbooks",
      link: "/books/category/academic/textbooks"
    },
    {
      id: 3,
      title: "Join Our Book Club",
      subtitle: "Connect with readers and participate in discussions about fascinating books",
      image: "/assets/images/hero/slide3.jpg",
      cta: "Learn More",
      link: "/book-club"
    }
  ];

  useEffect(() => {
    // Create array of refs for each slide
    slideRefs.current = slideRefs.current.slice(0, heroSlides.length);
    
    // Start the slideshow
    resetTimeout();
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [heroSlides.length]);

  useEffect(() => {
    // Animate the current slide content
    if (slideRefs.current[currentSlide]) {
      const title = slideRefs.current[currentSlide].querySelector('.hero-title');
      const subtitle = slideRefs.current[currentSlide].querySelector('.hero-subtitle');
      const cta = slideRefs.current[currentSlide].querySelector('.hero-cta');
      
      gsap.timeline()
        .fromTo(title, 
          { opacity: 0, y: 30 }, 
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
        )
        .fromTo(subtitle, 
          { opacity: 0, y: 20 }, 
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 
          "-=0.4"
        )
        .fromTo(cta, 
          { opacity: 0, y: 20 }, 
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 
          "-=0.4"
        );
    }
  }, [currentSlide]);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      setCurrentSlide((prevSlide) => 
        prevSlide === heroSlides.length - 1 ? 0 : prevSlide + 1
      );
      resetTimeout();
    }, 6000);
  };

  const handleDotClick = (index) => {
    setCurrentSlide(index);
    resetTimeout();
  };

  const handlePrevClick = () => {
    setCurrentSlide((prevSlide) => 
      prevSlide === 0 ? heroSlides.length - 1 : prevSlide - 1
    );
    resetTimeout();
  };

  const handleNextClick = () => {
    setCurrentSlide((prevSlide) => 
      prevSlide === heroSlides.length - 1 ? 0 : prevSlide + 1
    );
    resetTimeout();
  };

  return (
    <section className="hero-section">
      <div className="hero-slider">
        {heroSlides.map((slide, index) => (
          <div 
            key={slide.id}
            ref={el => slideRefs.current[index] = el}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <motion.div 
              className="hero-image-container"
              initial={{ scale: 1.05 }}
              animate={{ scale: index === currentSlide ? 1 : 1.05 }}
              transition={{ duration: 6, ease: "linear" }}
            >
              <img src={slide.image} alt={slide.title} className="hero-image" />
            </motion.div>
            <div className="hero-content">
              <div className="container">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <Link to={slide.link} className="hero-cta">
                  <motion.button 
                    className="btn btn-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {slide.cta}
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="hero-controls">
        <div className="container">
          <div className="controls-inner">
            <motion.button 
              className="hero-arrow hero-prev"
              onClick={handlePrevClick}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </motion.button>
            
            <div className="hero-dots">
              {heroSlides.map((_, index) => (
                <motion.div 
                  key={index}
                  className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => handleDotClick(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
            
            <motion.button 
              className="hero-arrow hero-next"
              onClick={handleNextClick}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;