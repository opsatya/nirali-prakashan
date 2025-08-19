import React from 'react';

const CheckoutPage = () => {
  return (
    <div>
      <h1>Checkout</h1>
      <form>
        <div>
          <label>Name:</label>
          <input type="text" placeholder="Enter your name" />
        </div>
        <div>
          <label>Address:</label>
          <input type="text" placeholder="Enter your address" />
        </div>
        <div>
          <label>Payment Method:</label>
          <select>
            <option value="credit-card">Credit Card</option>
            <option value="paypal">PayPal</option>
          </select>
        </div>
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default CheckoutPage;
