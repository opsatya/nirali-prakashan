import React, { createContext, useState, useContext } from 'react';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Add item to wishlist
  const addToWishlist = (book) => {
    setWishlistItems(prevItems => {
      // Check if item is already in wishlist
      const exists = prevItems.some(item => item.id === book.id);
      if (exists) return prevItems;
      
      return [...prevItems, book];
    });
  };

  // Remove item from wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // Check if item is in wishlist
  const isInWishlist = (id) => {
    return wishlistItems.some(item => item.id === id);
  };

  // Toggle wishlist sidebar
  const toggleWishlist = () => {
    setIsWishlistOpen(prev => !prev);
  };

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      isWishlistOpen,
      toggleWishlist,
      addToWishlist,
      removeFromWishlist,
      isInWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};
export { WishlistContext };