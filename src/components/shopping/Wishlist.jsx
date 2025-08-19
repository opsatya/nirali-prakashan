import React, { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WishlistContext } from '../../contexts/WishlistContext';
import { CartContext } from '../../contexts/CartContext';
import './Wishlist.css';

const Wishlist = ({ isVisible, onClose }) => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);
  const [moveToCartSuccess, setMoveToCartSuccess] = useState(null);

  // Close wishlist when ESC key is pressed
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isVisible) {
      document.addEventListener('keydown', handleEscKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isVisible, onClose]);

  // Prevent body scroll when wishlist is open
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'visible';
    }

    return () => {
      document.body.style.overflow = 'visible';
    };
  }, [isVisible]);

  const handleMoveToCart = (item) => {
    addToCart({ ...item, quantity: 1 });
    removeFromWishlist(item.id);
    setMoveToCartSuccess(item.title);
    
    // Clear success message after 3 seconds
    setTimeout(() => {
      setMoveToCartSuccess(null);
    }, 3000);
  };

  if (!isVisible) return null;

  return (
    <div className="wishlist-overlay">
      <motion.div 
        className="wishlist-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      
      <motion.div 
        className="wishlist-panel"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.3 }}
      >
        <div className="wishlist-header">
          <h2 className="wishlist-title">Your Wishlist {wishlistItems.length > 0 && `(${wishlistItems.length})`}</h2>
          <button className="close-button" onClick={onClose} aria-label="Close wishlist">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {moveToCartSuccess && (
          <motion.div 
            className="success-toast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="toast-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>"{moveToCartSuccess}" added to cart</span>
          </motion.div>
        )}

        <div className="wishlist-content">
          {wishlistItems.length === 0 ? (
            <div className="empty-wishlist">
              <svg xmlns="http://www.w3.org/2000/svg" className="empty-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <p className="empty-message">Your wishlist is empty</p>
              <button className="continue-shopping" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            <>
              <AnimatePresence>
                <ul className="wishlist-items">
                  {wishlistItems.map((item) => (
                    <motion.li 
                      key={item.id} 
                      className="wishlist-item"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="item-image">
                        <img src={item.cover} alt={item.title} />
                      </div>
                      <div className="item-details">
                        <h3 className="item-title">{item.title}</h3>
                        <p className="item-author">{item.author}</p>
                        <div className="item-price">${parseFloat(item.price).toFixed(2)}</div>
                        <div className="item-actions">
                          <button 
                            className="add-to-cart" 
                            onClick={() => handleMoveToCart(item)}
                          >
                            Add to Cart
                          </button>
                          <button 
                            className="remove-item" 
                            onClick={() => removeFromWishlist(item.id)}
                            aria-label="Remove item"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </AnimatePresence>
              
              {wishlistItems.length > 0 && (
                <div className="wishlist-actions">
                  <button 
                    className="move-all-to-cart"
                    onClick={() => {
                      wishlistItems.forEach(item => {
                        addToCart({ ...item, quantity: 1 });
                      });
                      clearWishlist();
                      onClose();
                    }}
                  >
                    Add All to Cart
                  </button>
                  <button 
                    className="clear-wishlist"
                    onClick={clearWishlist}
                  >
                    Clear Wishlist
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Wishlist;