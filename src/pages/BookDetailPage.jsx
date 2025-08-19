import React from 'react';
import BookDetail from '../components/book/BookDetail';
import RelatedBooks from '../components/book/RelatedBooks';

const BookDetailPage = () => {
  const book = {
    id: 1,
    title: 'Example Book',
    author: 'Author Name',
    description: 'This is a detailed description of the book.',
    price: 25,
    rating: 4.5,
    category: 'Fiction',
    // ...other book details
  };

  return (
    <div>
      <BookDetail book={book} />
      <RelatedBooks category={book.category} />
    </div>
  );
};

export default BookDetailPage;
