import React, { useState } from 'react';
import BookFilters from '../components/books/BookFilters';
import BookGrid from '../components/books/BookGrid';

const BooksPage = () => {
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: { min: 0, max: 100 },
    minRating: 0,
    searchTerm: '',
    sortBy: 'featured',
  });

  const books = [
    // Example book data
    { id: 1, title: 'Book 1', author: 'Author 1', price: 20, rating: 4.5, category: 'Fiction' },
    { id: 2, title: 'Book 2', author: 'Author 2', price: 15, rating: 4.0, category: 'Non-Fiction' },
    // ...more books
  ];

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div>
      <BookFilters onFilterChange={handleFilterChange} />
      <BookGrid books={books} filters={filters} />
    </div>
  );
};

export default BooksPage;
