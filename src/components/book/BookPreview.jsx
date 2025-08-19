import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BookPreview = ({ book, onClose }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const modalRef = useRef(null);
  
  // Handle close on escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  
  // Handle click outside modal
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);
  
  const nextPage = () => {
    if (currentPage < book.previewContent.length - 1 && !isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 300);
    }
  };
  
  const prevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 300);
    }
  };
  
  // Sample page content
  const previewPages = book.previewContent || [
    "This is a preview of the first chapter...",
    "This is a preview of the second chapter..."
  ];
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          ref={modalRef}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25 }}
          className="bg-white w-full max-w-4xl h-[80vh] rounded-lg shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="bg-gray-100 py-3 px-6 flex items-center justify-between border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">{book.title} - Preview</h3>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Book Content */}
          <div className="flex-1 flex overflow-hidden">
            {/* Book Pages */}
            <div className="flex-1 flex relative bg-gray-50">
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className={`w-full max-w-2xl h-full max-h-[80%] bg-white shadow-xl rounded transform transition-all duration-300 ${isFlipping ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}
                  style={{
                    backgroundImage: "linear-gradient(to right, #f1f1f1 0%, rgba(241, 241, 241, 0) 20%, rgba(241, 241, 241, 0) 80%, #f1f1f1 100%)"
                  }}
                >
                  <div className="h-full flex">
                    {/* Page Content */}
                    <div className="flex-1 p-8 overflow-y-auto">
                      <div className="prose max-w-none">
                        <h4 className="text-xl font-semibold mb-4">Chapter {currentPage + 1}</h4>
                        <p className="whitespace-pre-line leading-relaxed text-gray-700">
                          {previewPages[currentPage]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Navigation Controls */}
              <div className="absolute inset-x-0 bottom-8 flex justify-center items-center space-x-4">
                <button 
                  onClick={prevPage}
                  disabled={currentPage === 0 || isFlipping}
                  className={`p-2 rounded-full bg-white shadow-md ${currentPage === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <div className="bg-white px-4 py-2 rounded-full shadow-md text-sm font-medium text-gray-700">
                  Page {currentPage + 1} of {previewPages.length}
                </div>
                
                <button 
                  onClick={nextPage}
                  disabled={currentPage === previewPages.length - 1 || isFlipping}
                  className={`p-2 rounded-full bg-white shadow-md ${currentPage === previewPages.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="bg-gray-100 py-4 px-6 border-t border-gray-200 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Preview limited to {previewPages.length} pages
            </div>
            <button 
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-md"
            >
              Close Preview
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BookPreview;