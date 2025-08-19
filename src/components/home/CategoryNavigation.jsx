import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './CategoryNavigation.css';

const categories = [
  { id: 1, name: 'Fiction', icon: 'book-open' },
  { id: 2, name: 'Non-Fiction', icon: 'coffee' },
  { id: 3, name: 'Science & Tech', icon: 'cpu' },
  { id: 4, name: 'Business', icon: 'briefcase' },
  { id: 5, name: 'Arts & Design', icon: 'feather' },
  { id: 6, name: 'History', icon: 'clock' },
  { id: 7, name: 'Philosophy', icon: 'compass' },
  { id: 8, name: 'Children', icon: 'smile' }
];

const CategoryNavigation = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef(null);
  const scrollPosition = useScrollPosition();
  
  // Animation variants for the container
  const containerVariants = {
    collapsed: {
      height: "70px",
      opacity: 0.9,
      transition: { duration: 0.5, ease: "easeInOut" }
    },
    expanded: {
      height: "auto",
      opacity: 1,
      transition: { duration: 0.5, staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };
  
  // Animation variants for individual category items
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };
  
  // Close the expanded view when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // Subtle parallax effect based on scroll position
  const parallaxOffset = scrollPosition * -0.05;
  
  return (
    <section className="category-navigation-wrapper">
      <motion.div 
        className={`category-navigation ${isExpanded ? 'expanded' : 'collapsed'}`}
        ref={containerRef}
        variants={containerVariants}
        initial="collapsed"
        animate={isExpanded ? "expanded" : "collapsed"}
        style={{ y: parallaxOffset }}
      >
        <div className="category-navigation-header">
          <h2>Browse Categories</h2>
          <button 
            className="toggle-button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? "Collapse categories" : "Expand categories"}
          >
            <span className={`icon ${isExpanded ? 'icon-chevron-up' : 'icon-chevron-down'}`}></span>
          </button>
        </div>
        
        <motion.div className="category-grid">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              className={`category-item ${activeCategory === category.id ? 'active' : ''}`}
              variants={itemVariants}
              initial="hidden"
              animate={isExpanded ? "visible" : "hidden"}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveCategory(category.id);
                // In a real app, you would navigate or filter based on the category
              }}
            >
              <div className="category-icon">
                <span className={`icon icon-${category.icon}`}></span>
              </div>
              <span className="category-name">{category.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CategoryNavigation;