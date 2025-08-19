import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import BookCard from './BookCard';
import BookQuickView from './BookQuickView';
import './BookGrid.css';

const BookGrid = ({ books, filters }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [quickViewBook, setQuickViewBook] = useState(null);
  const gridRef = useRef(null);
  
  // Apply filters whenever filters or books change
  useEffect(() => {
    if (!books) return;
    
    let results = [...books];
    
    // Apply category filter
    if (filters.category && filters.category !== 'all') {
      results = results.filter(book => book.category === filters.category);
    }
    
    // Apply price range filter
    if (filters.priceRange.min !== 0 || filters.priceRange.max !== 100) {
      results = results.filter(
        book => book.price >= filters.priceRange.min && book.price <= filters.priceRange.max
      );
    }
    
    // Apply rating filter
    if (filters.minRating > 0) {
      results = results.filter(book => book.rating >= filters.minRating);
    }
    
    // Apply search term
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      results = results.filter(
        book => 
          book.title.toLowerCase().includes(term) || 
          book.author.toLowerCase().includes(term)
      );
    }
    
    // Sort results
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-low':
          results.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          results.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          results.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          results.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
          break;
        default:
          // Default sort by featured/popularity
          break;
      }
    }
    
    // Animate grid items when filter changes
    const gridElement = gridRef.current;
    if (gridElement && filteredBooks.length > 0) {
      gsap.fromTo(
        gridElement.children,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.05,
          ease: 'power3.out'
        }
      );
    }
    
    setFilteredBooks(results);
  }, [books, filters]);
  
  const openQuickView = (book) => {
    setQuickViewBook(book);
  };
  
  const closeQuickView = () => {
    setQuickViewBook(null);
  };
  
  const toggleViewMode = () => {
    setViewMode(prev => prev === 'grid' ? 'list' : 'grid');
  };
  
  return (
    <div className="book-grid-container">
      <div className="book-grid-controls">
        <div className="results-count">
          <span>{filteredBooks.length} books found</span>
        </div>
        <div className="view-toggle">
          <button 
            className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/>
              <rect x="11" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/>
              <rect x="1" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/>
              <rect x="11" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          <button 
            className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            aria-label="List view"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="2" width="16" height="2" rx="1" stroke="currentColor" strokeWidth="2"/>
              <rect x="1" y="8" width="16" height="2" rx="1" stroke="currentColor" strokeWidth="2"/>
              <rect x="1" y="14" width="16" height="2" rx="1" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
      </div>
      
      <motion.div 
        className={`books-grid ${viewMode}`}
        layout
        ref={gridRef}
      >
        <AnimatePresence>
          {filteredBooks.map(book => (
            <BookCard 
              key={book.id}
              book={book}
              viewMode={viewMode}
              onQuickView={() => openQuickView(book)}
            />
          ))}
        </AnimatePresence>
      </motion.div>
      
      <AnimatePresence>
        {quickViewBook && (
          <BookQuickView book={quickViewBook} onClose={closeQuickView} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookGrid;