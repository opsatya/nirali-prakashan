import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CartContext } from '../../contexts/CartContext';
import './Cart.css';

const Cart = ({ isVisible, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);
  const [isCheckout, setIsCheckout] = useState(false);

  // Close cart when ESC key is pressed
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

  // Prevent body scroll when cart is open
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

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(itemId, newQuantity);
  };

  if (!isVisible) return null;

  return (
    <div className="cart-overlay">
      <motion.div 
        className="cart-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      
      <motion.div 
        className="cart-panel"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.3 }}
      >
        <div className="cart-header">
          <h2 className="cart-title">Your Cart {cartItems.length > 0 && `(${cartItems.length})`}</h2>
          <button className="close-button" onClick={onClose} aria-label="Close cart">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <svg xmlns="http://www.w3.org/2000/svg" className="empty-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="empty-message">Your cart is empty</p>
              <button className="continue-shopping" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            <>
              <AnimatePresence>
                <ul className="cart-items">
                  {cartItems.map((item) => (
                    <motion.li 
                      key={item.id} 
                      className="cart-item"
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
                          <div className="quantity-control">
                            <button 
                              className="quantity-btn"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                            >
                              -
                            </button>
                            <span className="quantity-display">{item.quantity}</span>
                            <button 
                              className="quantity-btn"
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <button 
                            className="remove-item" 
                            onClick={() => removeFromCart(item.id)}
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
              
              <div className="cart-summary">
                <div className="subtotal">
                  <span className="subtotal-label">Subtotal</span>
                  <span className="subtotal-amount">${cartTotal.toFixed(2)}</span>
                </div>
                <p className="tax-note">Taxes and shipping calculated at checkout</p>
                <Link 
                  to="/checkout" 
                  className="checkout-button"
                  onClick={onClose}
                >
                  Proceed to Checkout
                </Link>
                <button className="continue-shopping" onClick={onClose}>Continue Shopping</button>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Cart;