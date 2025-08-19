import React, { useState, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../../contexts/CartContext';
import { WishlistContext } from '../../contexts/WishlistContext';
import BookPreview from './BookPreview';
import RelatedBooks from './RelatedBooks';

// Mock data - Replace with actual API call
const getBookById = (id) => {
  // This would be your actual data fetching function
  return {
    id,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    cover: '/assets/images/book-covers/great-gatsby.jpg',
    price: 12.99,
    originalPrice: 19.99,
    rating: 4.5,
    reviews: 128,
    description: 'Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway\'s interactions with mysterious millionaire Jay Gatsby and Gatsby\'s obsession to reunite with his former lover, Daisy Buchanan.',
    pages: 180,
    publishDate: 'April 10, 1925',
    isbn: '9780743273565',
    language: 'English',
    publisher: 'Scribner',
    category: 'Classic Literature',
    format: 'Paperback',
    tags: ['classic', 'american literature', 'romance', '1920s'],
    previewContent: ['Chapter 1 content...', 'Chapter 2 content...'],
    tableOfContents: ['Chapter 1: The Beginning', 'Chapter 2: Development', 'Chapter 3: Conclusion'],
    relatedBooks: [1, 2, 3, 4],
  };
};

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [showPreview, setShowPreview] = useState(false);
  
  useEffect(() => {
    const fetchBook = async () => {
      try {
        // In a real app, this would be an API call
        const bookData = getBookById(id);
        setBook(bookData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching book details:', error);
        setLoading(false);
      }
    };
    
    fetchBook();
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (book) {
      addToCart(book);
      
      // Show success notification
      // This could be implemented with a toast notification library
      alert('Book added to cart!');
    }
  };
  
  const handleWishlistToggle = () => {
    if (!book) return;
    
    if (isInWishlist(book.id)) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist(book);
    }
  };
  
  const handleBackClick = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Book not found</h2>
        <p className="text-gray-600 mb-6">We couldn't find the book you're looking for.</p>
        <button 
          onClick={handleBackClick}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  const isBookInWishlist = isInWishlist(book.id);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back Button */}
      <button 
        onClick={handleBackClick}
        className="flex items-center mb-6 text-blue-600 hover:text-blue-800 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Back to Books
      </button>
      
      {/* Book Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        {/* Book Cover */}
        <div className="md:col-span-4 lg:col-span-3">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-[2/3] bg-gray-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
          >
            <img 
              src={book.cover} 
              alt={book.title} 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = '/assets/images/book-covers/placeholder.jpg';
              }}
            />
            
            <button 
              onClick={() => setShowPreview(true)}
              className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-blue-600 px-4 py-2 rounded-full shadow-md hover:bg-blue-50 transition-colors text-sm font-medium"
            >
              Preview Book
            </button>
          </motion.div>
        </div>
        
        {/* Book Info */}
        <div className="md:col-span-8 lg:col-span-9">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{book.title}</h1>
            <p className="text-xl text-gray-600 mb-4">by {book.author}</p>
            
            {/* Rating */}
            {book.rating && (
              <div className="flex items-center mb-4">
                <div className="flex mr-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg 
                      key={star}
                      className={`w-5 h-5 ${star <= Math.round(book.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600">
                  {book.rating} ({book.reviews} reviews)
                </span>
              </div>
            )}
            
            {/* Price */}
            <div className="flex items-center mb-6">
              <span className="text-2xl font-bold text-gray-900">${book.price.toFixed(2)}</span>
              {book.originalPrice && (
                <>
                  <span className="text-lg text-gray-500 line-through ml-3">${book.originalPrice.toFixed(2)}</span>
                  <span className="ml-3 bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded">
                    {Math.round((1 - book.price / book.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>
            
            {/* Actions */}
            <div className="flex flex-wrap gap-4 mb-8">
              <button 
                onClick={handleAddToCart}
                className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                Add to Cart
              </button>
              
              <button 
                onClick={handleWishlistToggle}
                className={`flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-colors shadow-md hover:shadow-lg ${isBookInWishlist ? 'bg-pink-100 text-pink-600 hover:bg-pink-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 mr-2" 
                  viewBox="0 0 20 20" 
                  fill={isBookInWishlist ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" 
                    clipRule="evenodd" 
                  />
                </svg>
                {isBookInWishlist ? 'Added to Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
            
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                {['description', 'details', 'contents'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-1 text-center border-b-2 font-medium text-sm ${
                      activeTab === tab
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>
            
            {/* Tab Content */}
            <div className="prose max-w-none">
              {activeTab === 'description' && (
                <div>
                  <p className="text-gray-700 leading-relaxed">{book.description}</p>
                </div>
              )}
              
              {activeTab === 'details' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2">Book Details</h3>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span className="text-gray-600">Publisher:</span>
                        <span className="font-medium">{book.publisher}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Publication Date:</span>
                        <span className="font-medium">{book.publishDate}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Pages:</span>
                        <span className="font-medium">{book.pages}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Language:</span>
                        <span className="font-medium">{book.language}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Format:</span>
                        <span className="font-medium">{book.format}</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2">Product Information</h3>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span className="text-gray-600">ISBN:</span>
                        <span className="font-medium">{book.isbn}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Category:</span>
                        <span className="font-medium">{book.category}</span>
                      </li>
                      <li>
                        <span className="text-gray-600 block mb-1">Tags:</span>
                        <div className="flex flex-wrap gap-2">
                          {book.tags.map((tag) => (
                            <span key={tag} className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
              
              {activeTab === 'contents' && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Table of Contents</h3>
                  <ol className="list-decimal pl-5 space-y-2">
                    {book.tableOfContents.map((item, index) => (
                      <li key={index} className="text-gray-700">{item}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Related Books */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Readers Also Enjoyed</h2>
        <RelatedBooks bookIds={book.relatedBooks} currentBookId={book.id} />
      </div>
      
      {/* Book Preview Modal */}
      {showPreview && (
        <BookPreview 
          book={book}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
};

export default BookDetail;