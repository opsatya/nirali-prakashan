import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaShoppingCart, FaHeart } from 'react-icons/fa';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import Navigation from './Navigation';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { toggleCart, getCartItemsCount } = useCart();
  const { toggleWishlist, wishlistItems } = useWishlist();

  // Detect scroll to change header style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset search when navigating
  useEffect(() => {
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname]);

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) {
      setSearchQuery('');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // This would normally handle the search functionality
    console.log('Search query:', searchQuery);
    // For a real app, you would redirect to search results or filter books
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-container">
        <Link to="/" className="logo">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1>Nirali Prakashan</h1>
          </motion.div>
        </Link>

        <Navigation />

        <div className="header-actions">
          {/* Search button and form */}
          <motion.button 
            className="icon-button"
            onClick={toggleSearch}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaSearch />
          </motion.button>

          <AnimatePresence>
            {isSearchOpen && (
              <motion.form 
                className="search-form"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: '300px' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSearchSubmit}
              >
                <input
                  type="text"
                  placeholder="Search books..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              </motion.form>
            )}
          </AnimatePresence>

          {/* Wishlist button */}
          <motion.button 
            className="icon-button"
            onClick={toggleWishlist}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaHeart />
            {wishlistItems.length > 0 && (
              <motion.span 
                className="icon-badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                {wishlistItems.length}
              </motion.span>
            )}
          </motion.button>

          {/* Cart button */}
          <motion.button 
            className="icon-button"
            onClick={toggleCart}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaShoppingCart />
            {getCartItemsCount() > 0 && (
              <motion.span 
                className="icon-badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                {getCartItemsCount()}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
};

export default Header;