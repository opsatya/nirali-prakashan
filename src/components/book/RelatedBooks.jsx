import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './RelatedBooks.css';

// Mock data for related books
const getRelatedBooks = (bookIds, currentBookId) => {
  // This would be replaced with an actual API call
  return bookIds.map(id => ({
    id: id,
    title: `Related Book ${id}`,
    author: `Author ${id}`,
    cover: `/assets/images/book-covers/book-${id}.jpg`,
    price: 9.99 + id,
    rating: 4 + (id % 2) * 0.5,
  })).filter(book => book.id !== currentBookId);
};

const RelatedBooks = ({ bookIds, currentBookId }) => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);
  
  useEffect(() => {
    // Fetch related books (replace with actual API call)
    const fetchBooks = async () => {
      setIsLoading(true);
      try {
        // Simulate API call
        const data = getRelatedBooks(bookIds, currentBookId);
        setBooks(data);
      } catch (error) {
        console.error('Error fetching related books:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchBooks();
  }, [bookIds, currentBookId]);
  
  const scrollLeft = () => {
    if (scrollPosition > 0) {
      setScrollPosition(Math.max(0, scrollPosition - 300));
    }
  };
  
  const scrollRight = () => {
    const container = document.getElementById('related-books-container');
    if (container) {
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (scrollPosition < maxScroll) {
        setScrollPosition(Math.min(maxScroll, scrollPosition + 300));
      }
    }
  };
  
  useEffect(() => {
    const container = document.getElementById('related-books-container');
    if (container) {
      container.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  }, [scrollPosition]);
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (books.length === 0) {
    return (
      <div className="text-center py-8 bg-gray-50 rounded-lg">
        <p className="text-gray-600">No related books found.</p>
      </div>
    );
  }
  
  return (
    <div className="related-books-section">
      <h2 className="section-title">You May Also Like</h2>
      
      <div className="relative carousel-container">
        {/* Navigation Buttons */}
        <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 z-10">
          <button
            onClick={scrollLeft}
            className="nav-button prev-button"
            disabled={scrollPosition === 0}
            aria-label="Previous books"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
        
        <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
          <button
            onClick={scrollRight}
            className="nav-button next-button"
            aria-label="Next books"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        
        {/* Books Container */}
        <div 
          id="related-books-container"
          className="books-container" 
        >
          <div className="books-wrapper">
            {books.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="book-card"
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                <Link to={`/book/${book.id}`} className="book-link">
                  <div className="book-cover-container">
                    <img 
                      src={book.cover} 
                      alt={book.title} 
                      className="book-cover"
                      loading="lazy"
                    />
                    <div className="book-hover-overlay">
                      <span className="view-details">View Details</span>
                    </div>
                  </div>
                  <div className="book-info">
                    <h3 className="book-title">{book.title}</h3>
                    <p className="book-author">{book.author}</p>
                    <div className="book-meta">
                      <span className="book-price">${book.price.toFixed(2)}</span>
                      <div className="book-rating">
                        {Array.from({ length: Math.floor(book.rating) }).map((_, i) => (
                          <span key={i} className="star filled">★</span>
                        ))}
                        {book.rating % 1 !== 0 && <span className="star half-filled">★</span>}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatedBooks;