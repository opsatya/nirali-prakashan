import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './BookFilters.css';

const BookFilters = ({ onFilterChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    categories: [],
    priceRange: [0, 100],
    rating: 0,
    availability: false,
    discountOnly: false
  });
  
  const categories = [
    'Fiction', 'Non-Fiction', 'Science Fiction', 'Mystery', 
    'Romance', 'Biography', 'History', 'Self-Help', 
    'Business', 'Technology', 'Art & Design', 'Comics'
  ];
  
  const handleCategoryChange = (category) => {
    const newCategories = activeFilters.categories.includes(category)
      ? activeFilters.categories.filter(c => c !== category)
      : [...activeFilters.categories, category];
    
    const updatedFilters = {
      ...activeFilters,
      categories: newCategories
    };
    
    setActiveFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handlePriceChange = (e, index) => {
    const value = parseInt(e.target.value);
    const newPriceRange = [...activeFilters.priceRange];
    newPriceRange[index] = value;
    
    const updatedFilters = {
      ...activeFilters,
      priceRange: newPriceRange
    };
    
    setActiveFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handleRatingChange = (rating) => {
    const updatedFilters = {
      ...activeFilters,
      rating: activeFilters.rating === rating ? 0 : rating
    };
    
    setActiveFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const handleToggleChange = (filterName) => {
    const updatedFilters = {
      ...activeFilters,
      [filterName]: !activeFilters[filterName]
    };
    
    setActiveFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };
  
  const resetFilters = () => {
    const resetFiltersState = {
      categories: [],
      priceRange: [0, 100],
      rating: 0,
      availability: false,
      discountOnly: false
    };
    
    setActiveFilters(resetFiltersState);
    onFilterChange(resetFiltersState);
  };
  
  const containerVariants = {
    closed: {
      height: "3rem",
      overflow: "hidden"
    },
    open: {
      height: "auto",
      overflow: "visible"
    }
  };
  
  return (
    <motion.div 
      className="book-filters"
      initial="closed"
      animate={isExpanded ? "open" : "closed"}
      variants={containerVariants}
      transition={{ duration: 0.3 }}
    >
      <div className="filter-header">
        <h3>Filters</h3>
        <div className="filter-actions">
          <button 
            className="btn-reset" 
            onClick={resetFilters}
          >
            Reset
          </button>
          <button 
            className="btn-toggle" 
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            )}
          </button>
        </div>
      </div>
      
      <div className="filter-content">
        <div className="filter-section">
          <h4>Categories</h4>
          <div className="category-filters">
            {categories.map(category => (
              <label key={category} className="category-checkbox">
                <input 
                  type="checkbox"
                  checked={activeFilters.categories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                <span className="checkmark"></span>
                {category}
              </label>
            ))}
          </div>
        </div>
        
        <div className="filter-section">
          <h4>Price Range</h4>
          <div className="price-range-inputs">
            <div className="price-input">
              <label>Min:</label>
              <input 
                type="number" 
                min="0" 
                max="1000" 
                value={activeFilters.priceRange[0]} 
                onChange={(e) => handlePriceChange(e, 0)}
              />
            </div>
            <div className="price-input">
              <label>Max:</label>
              <input 
                type="number" 
                min="0" 
                max="1000" 
                value={activeFilters.priceRange[1]} 
                onChange={(e) => handlePriceChange(e, 1)}
              />
            </div>
          </div>
          <div className="price-range-slider">
            <input 
              type="range"
              min="0"
              max="100"
              value={activeFilters.priceRange[0]}
              onChange={(e) => handlePriceChange(e, 0)}
              className="slider"
            />
            <input 
              type="range"
              min="0"
              max="100"
              value={activeFilters.priceRange[1]}
              onChange={(e) => handlePriceChange(e, 1)}
              className="slider"
            />
          </div>
        </div>
        
        <div className="filter-section">
          <h4>Rating</h4>
          <div className="rating-filters">
            {[5, 4, 3, 2, 1].map(rating => (
              <div 
                key={rating} 
                className={`rating-option ${activeFilters.rating === rating ? 'active' : ''}`}
                onClick={() => handleRatingChange(rating)}
              >
                <div className="stars-container">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i} 
                      className="star-icon" 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24"
                      fill={i < rating ? "var(--color-primary)" : "var(--color-border)"}
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                    </svg>
                  ))}
                </div>
                <span className="rating-text">{rating} & Up</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="filter-section">
          <h4>Other Filters</h4>
          <div className="toggle-filters">
            <label className="toggle-switch">
              <input 
                type="checkbox"
                checked={activeFilters.availability}
                onChange={() => handleToggleChange('availability')}
              />
              <span className="toggle-slider"></span>
              <span className="toggle-label">In Stock Only</span>
            </label>
            <label className="toggle-switch">
              <input 
                type="checkbox"
                checked={activeFilters.discountOnly}
                onChange={() => handleToggleChange('discountOnly')}
              />
              <span className="toggle-slider"></span>
              <span className="toggle-label">Discounted Only</span>
            </label>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookFilters;