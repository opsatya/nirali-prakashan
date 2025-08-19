import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './NewArrivals.css';

// Make sure to register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const NewArrivals = () => {
  const containerRef = useRef(null);
  const bookRefs = useRef([]);
  
  useEffect(() => {
    const books = bookRefs.current;
    
    if (books.length === 0) return;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      }
    });
    
    tl.fromTo(books, 
      { 
        y: 50, 
        opacity: 0 
      }, 
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2,
        ease: 'power3.out'
      }
    );
    
    return () => {
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
      tl.kill();
    };
  }, []);

  const newArrivals = [
    {
      id: 1,
      title: "The Silent Echo",
      author: "Maya Johnson",
      cover: "/assets/images/book-covers/silent-echo.jpg",
      price: 18.99,
      rating: 4.3,
      reviews: 782,
      category: "Mystery"
    },
    {
      id: 2,
      title: "Quantum Horizons",
      author: "David Chen",
      cover: "/assets/images/book-covers/quantum-horizons.jpg",
      price: 21.50,
      rating: 4.6,
      reviews: 543,
      category: "Science Fiction"
    },
    {
      id: 3,
      title: "Midnight Gardens",
      author: "Sophia Martinez",
      cover: "/assets/images/book-covers/midnight-gardens.jpg",
      price: 16.75,
      rating: 4.2,
      reviews: 651,
      category: "Fantasy"
    },
    {
      id: 4,
      title: "The Last Theorem",
      author: "James Wilson",
      cover: "/assets/images/book-covers/last-theorem.jpg",
      price: 19.99,
      rating: 4.7,
      reviews: 489,
      category: "Academic"
    }
  ];
  
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
      <div className="book-rating-stars">
        {[...Array(fullStars)].map((_, i) => (
          <svg key={`full-${i}`} className="star-icon" width="16" height="16" viewBox="0 0 16 16">
            <path d="M8 0L9.79 5.15H15.36L10.78 8.35L12.57 13.5L8 10.3L3.43 13.5L5.22 8.35L0.64 5.15H6.21L8 0Z" fill="var(--color-primary)" />
          </svg>
        ))}
        
        {hasHalfStar && (
          <svg className="star-icon" width="16" height="16" viewBox="0 0 16 16">
            <defs>
              <linearGradient id="halfStarNew" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="50%" stopColor="var(--color-primary)" />
                <stop offset="50%" stopColor="#D1D5DB" />
              </linearGradient>
            </defs>
            <path d="M8 0L9.79 5.15H15.36L10.78 8.35L12.57 13.5L8 10.3L3.43 13.5L5.22 8.35L0.64 5.15H6.21L8 0Z" fill="url(#halfStarNew)" />
          </svg>
        )}
        
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={`empty-${i}`} className="star-icon" width="16" height="16" viewBox="0 0 16 16">
            <path d="M8 0L9.79 5.15H15.36L10.78 8.35L12.57 13.5L8 10.3L3.43 13.5L5.22 8.35L0.64 5.15H6.21L8 0Z" fill="#D1D5DB" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="new-arrivals" ref={containerRef}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          New Arrivals
        </motion.h2>
        
        <div className="new-arrivals-grid">
          {newArrivals.map((book, index) => (
            <motion.div 
              className="book-card"
              key={book.id}
              ref={el => bookRefs.current[index] = el}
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
                  <div className="book-quick-view">
                    <span>Quick View</span>
                  </div>
                </div>
                <div className="book-info">
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-author">by {book.author}</p>
                  <div className="book-rating">
                    {renderStars(book.rating)}
                    <span className="book-reviews">({book.reviews})</span>
                  </div>
                  <div className="book-details">
                    <span className="book-price">${book.price.toFixed(2)}</span>
                    <span className="book-category">{book.category}</span>
                  </div>
                </div>
              </Link>
              <button className="add-to-cart">Add to Cart</button>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="view-all-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Link to="/books" className="view-all-link">
            View All Books
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default NewArrivals;