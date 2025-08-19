import React, { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartContext } from '../../contexts/CartContext';
import './CheckoutProcess.css';

const steps = [
  { id: 'information', title: 'Information' },
  { id: 'shipping', title: 'Shipping' },
  { id: 'payment', title: 'Payment' },
  { id: 'review', title: 'Review' }
];

const CheckoutProcess = () => {
  const [currentStep, setCurrentStep] = useState('information');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phoneNumber: '',
    shippingMethod: 'standard',
    paymentMethod: 'creditCard',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveInfo: false
  });
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const getStepIndex = (stepId) => {
    return steps.findIndex(step => step.id === stepId);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleNextStep = () => {
    const currentIndex = getStepIndex(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevStep = () => {
    const currentIndex = getStepIndex(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id);
      window.scrollTo(0, 0);
    }
  };

  const handleStepClick = (stepId) => {
    const clickedIndex = getStepIndex(stepId);
    const currentIndex = getStepIndex(currentStep);
    
    // Only allow going to steps that are completed or the next one
    if (clickedIndex <= currentIndex + 1) {
      setCurrentStep(stepId);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (currentStep === 'review') {
      // Simulate order submission
      setIsOrderComplete(true);
      setOrderNumber(`ORD-${Math.floor(100000 + Math.random() * 900000)}`);
      clearCart();
      window.scrollTo(0, 0);
    } else {
      handleNextStep();
    }
  };

  const validateForm = () => {
    switch (currentStep) {
      case 'information':
        return formData.email && formData.firstName && formData.lastName && 
               formData.address && formData.city && formData.state && 
               formData.zipCode && formData.country;
      case 'shipping':
        return formData.shippingMethod;
      case 'payment':
        return formData.paymentMethod === 'creditCard' ? 
               (formData.cardNumber && formData.cardName && 
                formData.expiryDate && formData.cvv) : true;
      default:
        return true;
    }
  };

  // Check if cart is empty and redirect if needed
  useEffect(() => {
    if (cartItems.length === 0 && !isOrderComplete) {
      // In a real app, you'd use React Router to redirect
      // For now, we'll just log it
      console.log('Cart is empty, would redirect to cart page');
    }
  }, [cartItems, isOrderComplete]);

  if (isOrderComplete) {
    return (
      <div className="checkout-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="order-confirmation"
        >
          <div className="confirmation-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2>Thank you for your order!</h2>
          <p className="order-number">Order Number: <span>{orderNumber}</span></p>
          <p>We've sent a confirmation email to <strong>{formData.email}</strong></p>
          <div className="shipping-info">
            <h3>Shipping Information</h3>
            <p>{formData.firstName} {formData.lastName}</p>
            <p>{formData.address}</p>
            <p>{formData.city}, {formData.state} {formData.zipCode}</p>
            <p>{formData.country}</p>
          </div>
          <button className="primary-button" onClick={() => window.location.href = '/'}>
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <div className="checkout-steps">
          {steps.map((step, index) => (
            <div key={step.id} className="step-item">
              <button 
                className={`step-button ${currentStep === step.id ? 'active' : ''} 
                            ${getStepIndex(step.id) < getStepIndex(currentStep) ? 'completed' : ''}`}
                onClick={() => handleStepClick(step.id)}
                disabled={getStepIndex(step.id) > getStepIndex(currentStep) + 1}
              >
                <span className="step-number">{index + 1}</span>
                <span className="step-title">{step.title}</span>
              </button>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>
      </div>

      <div className="checkout-content">
        <div className="checkout-form-container">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="step-content"
              >
                {currentStep === 'information' && (
                  <div className="information-step">
                    <h2>Contact Information</h2>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <h2>Shipping Address</h2>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="address">Address</label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="city">City</label>
                        <input
                          type="text"
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="state">State/Province</label>
                        <input
                          type="text"
                          id="state"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="zipCode">ZIP/Postal Code</label>
                        <input
                          type="text"
                          id="zipCode"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="country">Country</label>
                        <select
                          id="country"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          required
                        >
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Australia">Australia</option>
                          {/* Add more countries as needed */}
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="phoneNumber">Phone Number (optional)</label>
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group checkbox">
                      <input
                        type="checkbox"
                        id="saveInfo"
                        name="saveInfo"
                        checked={formData.saveInfo}
                        onChange={handleChange}
                      />
                      <label htmlFor="saveInfo">Save this information for next time</label>
                    </div>
                  </div>
                )}

                {currentStep === 'shipping' && (
                  <div className="shipping-step">
                    <h2>Shipping Method</h2>
                    <div className="shipping-options">
                      <div className="shipping-option">
                        <input
                          type="radio"
                          id="standard"
                          name="shippingMethod"
                          value="standard"
                          checked={formData.shippingMethod === 'standard'}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="standard">
                          <div className="shipping-option-content">
                            <div className="shipping-option-info">
                              <h3>Standard Shipping</h3>
                              <p>Delivery in 3-5 business days</p>
                            </div>
                            <div className="shipping-option-price">$5.99</div>
                          </div>
                        </label>
                      </div>

                      <div className="shipping-option">
                        <input
                          type="radio"
                          id="express"
                          name="shippingMethod"
                          value="express"
                          checked={formData.shippingMethod === 'express'}
                          onChange={handleChange}
                        />
                        <label htmlFor="express">
                          <div className="shipping-option-content">
                            <div className="shipping-option-info">
                              <h3>Express Shipping</h3>
                              <p>Delivery in 1-2 business days</p>
                            </div>
                            <div className="shipping-option-price">$12.99</div>
                          </div>
                        </label>
                      </div>

                      <div className="shipping-option">
                        <input
                          type="radio"
                          id="overnight"
                          name="shippingMethod"
                          value="overnight"
                          checked={formData.shippingMethod === 'overnight'}
                          onChange={handleChange}
                        />
                        <label htmlFor="overnight">
                          <div className="shipping-option-content">
                            <div className="shipping-option-info">
                              <h3>Overnight Shipping</h3>
                              <p>Next day delivery</p>
                            </div>
                            <div className="shipping-option-price">$19.99</div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 'payment' && (
                  <div className="payment-step">
                    <h2>Payment Method</h2>
                    <div className="payment-options">
                      <div className="payment-option">
                        <input
                          type="radio"
                          id="creditCard"
                          name="paymentMethod"
                          value="creditCard"
                          checked={formData.paymentMethod === 'creditCard'}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="creditCard">
                          <div className="payment-option-content">
                            <h3>Credit Card</h3>
                            <div className="card-icons">
                              <span className="card-icon visa"></span>
                              <span className="card-icon mastercard"></span>
                              <span className="card-icon amex"></span>
                              <span className="card-icon discover"></span>
                            </div>
                          </div>
                        </label>
                      </div>

                      <div className="payment-option">
                        <input
                          type="radio"
                          id="paypal"
                          name="paymentMethod"
                          value="paypal"
                          checked={formData.paymentMethod === 'paypal'}
                          onChange={handleChange}
                        />
                        <label htmlFor="paypal">
                          <div className="payment-option-content">
                            <h3>PayPal</h3>
                            <div className="card-icons">
                              <span className="card-icon paypal"></span>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>

                    {formData.paymentMethod === 'creditCard' && (
                      <div className="credit-card-form">
                        <div className="form-group">
                          <label htmlFor="cardNumber">Card Number</label>
                          <input
                            type="text"
                            id="cardNumber"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleChange}
                            placeholder="1234 5678 9012 3456"
                            required
                          />
                        </div>

                        <div className="form-group">
                          <label htmlFor="cardName">Name on Card</label>
                          <input
                            type="text"
                            id="cardName"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        <div className="form-row">
                          <div className="form-group">
                            <label htmlFor="expiryDate">Expiry Date</label>
                            <input
                              type="text"
                              id="expiryDate"
                              name="expiryDate"
                              value={formData.expiryDate}
                              onChange={handleChange}
                              placeholder="MM/YY"
                              required
                            />
                          </div>
                          <div className="form-group">
                            <label htmlFor="cvv">CVV</label>
                            <input
                              type="text"
                              id="cvv"
                              name="cvv"
                              value={formData.cvv}
                              onChange={handleChange}
                              placeholder="123"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {currentStep === 'review' && (
                  <div className="review-step">
                    <h2>Order Review</h2>
                    
                    <div className="review-section">
                      <div className="review-header">
                        <h3>Shipping Information</h3>
                        <button type="button" className="edit-button" onClick={() => setCurrentStep('information')}>
                          Edit
                        </button>
                      </div>
                      <div className="review-content">
                        <p>{formData.firstName} {formData.lastName}</p>
                        <p>{formData.address}</p>
                        <p>{formData.city}, {formData.state} {formData.zipCode}</p>
                        <p>{formData.country}</p>
                        <p>{formData.email}</p>
                        {formData.phoneNumber && <p>{formData.phoneNumber}</p>}
                      </div>
                    </div>
                    
                    <div className="review-section">
                      <div className="review-header">
                        <h3>Shipping Method</h3>
                        <button type="button" className="edit-button" onClick={() => setCurrentStep('shipping')}>
                          Edit
                        </button>
                      </div>
                      <div className="review-content">
                        {formData.shippingMethod === 'standard' && 
                          <p>Standard Shipping (3-5 business days) - $5.99</p>
                        }
                        {formData.shippingMethod === 'express' && 
                          <p>Express Shipping (1-2 business days) - $12.99</p>
                        }
                        {formData.shippingMethod === 'overnight' && 
                          <p>Overnight Shipping (Next day delivery) - $19.99</p>
                        }
                      </div>
                    </div>
                    
                    <div className="review-section">
                      <div className="review-header">
                        <h3>Payment Method</h3>
                        <button type="button" className="edit-button" onClick={() => setCurrentStep('payment')}>
                          Edit
                        </button>
                      </div>
                      <div className="review-content">
                        {formData.paymentMethod === 'creditCard' && (
                          <>
                            <p>Credit Card</p>
                            <p>Card ending in {formData.cardNumber.slice(-4)}</p>
                            <p>{formData.cardName}</p>
                          </>
                        )}
                        {formData.paymentMethod === 'paypal' && <p>PayPal</p>}
                      </div>
                    </div>
                    
                    <div className="review-section">
                      <h3>Order Summary</h3>
                      <div className="order-items">
                        {cartItems.map((item) => (
                          <div key={item.id} className="order-item">
                            <div className="item-image">
                              <img src={item.cover} alt={item.title} />
                            </div>
                            <div className="item-details">
                              <h4>{item.title}</h4>
                              <p className="item-author">by {item.author}</p>
                              <p className="item-quantity">Qty: {item.quantity}</p>
                            </div>
                            <div className="item-price">${(item.price * item.quantity).toFixed(2)}</div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="order-summary-details">
                        <div className="summary-row">
                          <span>Subtotal</span>
                          <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                          <span>Shipping</span>
                          <span>
                            {formData.shippingMethod === 'standard' && '$5.99'}
                            {formData.shippingMethod === 'express' && '$12.99'}
                            {formData.shippingMethod === 'overnight' && '$19.99'}
                          </span>
                        </div>
                        <div className="summary-row">
                          <span>Tax</span>
                          <span>${(cartTotal * 0.07).toFixed(2)}</span>
                        </div>
                        <div className="summary-row total">
                          <span>Total</span>
                          <span>
                            ${(
                              cartTotal + 
                              (formData.shippingMethod === 'standard' ? 5.99 : 
                               formData.shippingMethod === 'express' ? 12.99 : 19.99) + 
                              (cartTotal * 0.07)
                            ).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="form-buttons">
              {currentStep !== steps[0].id && (
                <button 
                  type="button" 
                  className="secondary-button" 
                  onClick={handlePrevStep}
                >
                  Back
                </button>
              )}
              <button 
                type="submit" 
                className="primary-button" 
                disabled={!validateForm()}
              >
                {currentStep === 'review' ? 'Place Order' : 'Continue'}
              </button>
            </div>
          </form>
        </div>

        <div className="checkout-sidebar">
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img src={item.cover} alt={item.title} />
                  </div>
                  <div className="item-details">
                    <h4>{item.title}</h4>
                    <p className="item-author">by {item.author}</p>
                    <p className="item-quantity">Qty: {item.quantity}</p>
                    <p className="item-price">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-totals">
              <div className="totals-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="totals-row">
                <span>Shipping</span>
                <span>
                  {formData.shippingMethod === 'standard' && '$5.99'}
                  {formData.shippingMethod === 'express' && '$12.99'}
                  {formData.shippingMethod === 'overnight' && '$19.99'}
                  {!formData.shippingMethod && 'Calculated at next step'}
                </span>
              </div>
              <div className="totals-row">
                <span>Tax</span>
                <span>${(cartTotal * 0.07).toFixed(2)}</span>
              </div>
              <div className="totals-row total">
                <span>Total</span>
                <span>
                  ${(
                    cartTotal + 
                    (formData.shippingMethod === 'standard' ? 5.99 : 
                     formData.shippingMethod === 'express' ? 12.99 : 
                     formData.shippingMethod === 'overnight' ? 19.99 : 0) + 
                    (cartTotal * 0.07)
                  ).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutProcess;