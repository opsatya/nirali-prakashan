import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './Navigation.css';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const scrollPosition = useScrollPosition();
  const location = useLocation();
  
  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveCategory(null);
  }, [location]);

  const categories = [
    {
      name: 'Fiction',
      subcategories: ['Literary Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Romance', 'Thriller']
    },
    {
      name: 'Non-Fiction',
      subcategories: ['Biography', 'History', 'Science', 'Self-Help', 'Business', 'Philosophy']
    },
    {
      name: 'Academic',
      subcategories: ['Textbooks', 'Reference', 'Study Guides', 'Research Papers']
    },
    {
      name: 'Children',
      subcategories: ['Picture Books', 'Middle Grade', 'Young Adult', 'Educational']
    }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(prevState => !prevState);
    
    if (activeCategory) {
      setActiveCategory(null);
    }
  };

  const handleCategoryHover = (category) => {
    if (window.innerWidth > 768) {
      setActiveCategory(category);
    }
  };

  const handleCategoryClick = (category) => {
    if (window.innerWidth <= 768) {
      setActiveCategory(activeCategory === category ? null : category);
    }
  };

  return (
    <nav className={`site-navigation ${scrollPosition > 50 ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="nav-left">
          <Link to="/" className="site-logo">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Nirali Prakshan
            </motion.span>
          </Link>
        </div>
        
        <div className="nav-center">
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {categories.map((category) => (
              <li 
                key={category.name}
                className={`nav-item ${activeCategory === category.name ? 'active' : ''}`}
                onMouseEnter={() => handleCategoryHover(category.name)}
                onMouseLeave={() => handleCategoryHover(null)}
                onClick={() => handleCategoryClick(category.name)}
              >
                <Link to={`/books/category/${category.name.toLowerCase()}`} className="nav-link">
                  {category.name}
                  <svg className="dropdown-icon" width="10" height="6" viewBox="0 0 10 6">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </svg>
                </Link>
                
                <AnimatePresence>
                  {activeCategory === category.name && (
                    <motion.div 
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ul className="subcategory-list">
                        {category.subcategories.map((subcategory) => (
                          <motion.li 
                            key={subcategory}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                          >
                            <Link 
                              to={`/books/category/${category.name.toLowerCase()}/${subcategory.toLowerCase().replace(/\s+/g, '-')}`}
                              className="subcategory-link"
                            >
                              {subcategory}
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
            
            <li className="nav-item">
              <Link to="/books" className="nav-link">
                All Books
              </Link>
            </li>
            
            <li className="nav-item">
              <Link to="/book-club" className="nav-link">
                Book Club
              </Link>
            </li>
            
            <li className="nav-item">
              <Link to="/blog" className="nav-link">
                Blog
              </Link>
            </li>
          </ul>
        </div>
        
        <div className="nav-right">
          <div className="nav-search">
            <button className="search-toggle">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path d="M12.5 11h-.8l-.3-.3c1-1.1 1.6-2.6 1.6-4.2C13 2.9 10.1 0 6.5 0S0 2.9 0 6.5 2.9 13 6.5 13c1.6 0 3.1-.6 4.2-1.6l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0C4 11 2 9 2 6.5S4 2 6.5 2 11 4 11 6.5 9 11 6.5 11z" fill="currentColor" />
              </svg>
            </button>
          </div>
          
          <Link to="/wishlist" className="nav-icon-link">
            <svg width="20" height="18" viewBox="0 0 20 18">
              <path d="M10 18L8.55 16.7C3.4 12.1 0 9.1 0 5.5C0 2.4 2.4 0 5.5 0C7.2 0 8.9 0.8 10 2.1C11.1 0.8 12.8 0 14.5 0C17.6 0 20 2.4 20 5.5C20 9.1 16.6 12.1 11.45 16.7L10 18Z" fill="currentColor" />
            </svg>
            <span className="nav-icon-count">0</span>
          </Link>
          
          <Link to="/cart" className="nav-icon-link">
            <svg width="20" height="20" viewBox="0 0 20 20">
              <path d="M6 16C4.9 16 4.01 16.9 4.01 18C4.01 19.1 4.9 20 6 20C7.1 20 8 19.1 8 18C8 16.9 7.1 16 6 16ZM0 0V2H2L5.6 9.59L4.2 12.04C4.08 12.32 4 12.64 4 13C4 14.1 4.9 15 6 15H18V13H6.42C6.28 13 6.17 12.89 6.17 12.75L6.2 12.63L7.1 11H14.55C15.3 11 15.96 10.59 16.3 9.97L19.88 3.5C19.96 3.34 20 3.17 20 3C20 2.45 19.55 2 19 2H4.21L3.27 0H0ZM16 16C14.9 16 14.01 16.9 14.01 18C14.01 19.1 14.9 20 16 20C17.1 20 18 19.1 18 18C18 16.9 17.1 16 16 16Z" fill="currentColor" />
            </svg>
            <span className="nav-icon-count">0</span>
          </Link>
          
          <Link to="/account" className="nav-icon-link">
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path d="M9 0C4.03 0 0 4.03 0 9C0 13.97 4.03 18 9 18C13.97 18 18 13.97 18 9C18 4.03 13.97 0 9 0ZM9 2.7C10.71 2.7 12.1 4.09 12.1 5.8C12.1 7.51 10.71 8.9 9 8.9C7.29 8.9 5.9 7.51 5.9 5.8C5.9 4.09 7.29 2.7 9 2.7ZM9 15.6C6.88 15.6 4.97 14.55 3.8 12.93C3.83 10.97 7.7 9.9 9 9.9C10.3 9.9 14.17 10.97 14.2 12.93C13.03 14.55 11.12 15.6 9 15.6Z" fill="currentColor" />
            </svg>
          </Link>
          
          <button className="menu-toggle" onClick={toggleMenu}>
            <span className={`menu-icon ${isMenuOpen ? 'active' : ''}`}></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;