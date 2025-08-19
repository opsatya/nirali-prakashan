import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CartContext } from '../../contexts/CartContext';
import { WishlistContext } from '../../contexts/WishlistContext';
import BookQuickView from './BookQuickView';
import './BookCard.css';

const BookCard = ({ book }) => {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);
  const [showQuickView, setShowQuickView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const inWishlist = isInWishlist(book.id);
  
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(book);
    
    // Show add to cart animation
    const button = e.currentTarget;
    const originalText = button.innerHTML;
    button.innerHTML = 'Added! ✓';
    button.classList.add('added');
    
    setTimeout(() => {
      button.innerHTML = originalText;
      button.classList.remove('added');
    }, 1500);
  };
  
  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (inWishlist) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist(book);
    }
  };
  
  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowQuickView(true);
  };
  
  return (
    <>
      <motion.div 
        className="book-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -10 }}
      >
        <Link to={`/book/${book.id}`}>
          <div className="book-cover">
            <img 
              src={book.cover} 
              alt={book.title} 
              onError={(e) => { e.target.src = '/assets/images/book-covers/placeholder.jpg'; }} 
              aria-label={`Cover of ${book.title}`}
            />
            
            <AnimatePresence>
              {isHovered && (
                <motion.div 
                  className="book-actions"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <button 
                    className="quick-view-btn"
                    onClick={handleQuickView}
                  >
                    Quick View
                  </button>
                  
                  <div className="action-buttons">
                    <button 
                      className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
                      onClick={handleWishlistToggle}
                      aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={inWishlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                    </button>
                    
                    <button 
                      className="cart-btn"
                      onClick={handleAddToCart}
                      aria-label="Add to cart"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                      </svg>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="book-info">
            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">{book.author}</p>
            
            <div className="book-details">
              <span className="book-price">${book.price.toFixed(2)}</span>
              
              {book.originalPrice && (
                <span className="book-original-price">${book.originalPrice.toFixed(2)}</span>
              )}
              
              {book.rating && (
                <div className="book-rating">
                  <span className="stars" style={{ '--rating': book.rating }}></span>
                  <span className="rating-value">({book.rating})</span>
                </div>
              )}
            </div>
          </div>
        </Link>
      </motion.div>
      
      <AnimatePresence>
        {showQuickView && (
          <BookQuickView 
            book={book} 
            onClose={() => setShowQuickView(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default BookCard;