import React, { useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CartContext } from '../../contexts/CartContext';
import { WishlistContext } from '../../contexts/WishlistContext';
import './BookQuickView.css';

const BookQuickView = ({ book, onClose }) => {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);
  
  const inWishlist = isInWishlist(book.id);
  
  useEffect(() => {
    // Close modal on escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  
  const handleAddToCart = () => {
    addToCart(book);
    
    // Show success message
    const button = document.querySelector('.quick-view-add-to-cart');
    const originalText = button.innerHTML;
    button.innerHTML = 'Added to Cart! ✓';
    button.classList.add('added');
    
    setTimeout(() => {
      button.innerHTML = originalText;
      button.classList.remove('added');
    }, 1500);
  };
  
  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist(book);
    }
  };
  
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('quick-view-overlay')) {
      onClose();
    }
  };
  
  return (
    <motion.div 
      className="quick-view-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleOverlayClick}
    >
      <motion.div 
        className="quick-view-modal"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="quick-view-close" onClick={onClose}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        <div className="quick-view-content">
          <div className="quick-view-image">
            <img src={book.cover} alt={book.title} />
          </div>
          
          <div className="quick-view-info">
            <h2 className="quick-view-title">{book.title}</h2>
            <p className="quick-view-author">By {book.author}</p>
            
            {book.rating && (
              <div className="quick-view-rating">
                <span className="stars" style={{ '--rating': book.rating }}></span>
                <span className="rating-count">({book.rating})</span>
              </div>
            )}
            
            <div className="quick-view-price">
              <span className="current-price">${book.price.toFixed(2)}</span>
              {book.originalPrice && (
                <span className="original-price">${book.originalPrice.toFixed(2)}</span>
              )}
              
              {book.originalPrice && (
                <span className="discount-badge">
                  {Math.round((1 - book.price / book.originalPrice) * 100)}% OFF
                </span>
              )}
            </div>
            
            <div className="quick-view-description">
              <p>{book.description || 'No description available.'}</p>
            </div>
            
            <div className="quick-view-details">
              <div className="detail-item">
                <span className="detail-label">Pages:</span>
                <span className="detail-value">{book.pages || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Published:</span>
                <span className="detail-value">{book.publishDate || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">ISBN:</span>
                <span className="detail-value">{book.isbn || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Language:</span>
                <span className="detail-value">{book.language || 'English'}</span>
              </div>
            </div>
            
            <div className="quick-view-actions">
              <button 
                className="quick-view-add-to-cart"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
              
              <button 
                className={`quick-view-wishlist ${inWishlist ? 'active' : ''}`}
                onClick={handleWishlistToggle}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={inWishlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                {inWishlist ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>
            
            <Link to={`/book/${book.id}`} className="quick-view-details-link">
              View Full Details
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BookQuickView; 