import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Newsletter Section */}
        <motion.div 
          className="newsletter-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div className="newsletter-content" variants={itemVariants}>
            <h2 className="newsletter-title">Join our reading community</h2>
            <p className="newsletter-description">Be the first to know about new releases, special offers, and literary events.</p>
          </motion.div>
          <motion.form className="newsletter-form" variants={itemVariants}>
            <input type="email" placeholder="Your email address" className="newsletter-input" />
            <button type="submit" className="newsletter-button">
              Subscribe <span className="arrow">→</span>
            </button>
          </motion.form>
        </motion.div>

        {/* Main Footer Content */}
        <motion.div 
          className="footer-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {/* Brand Section */}
          <motion.div className="footer-brand" variants={itemVariants}>
            <div className="footer-logo">
              <span className="logo-decor"></span>
              Nirali Prakashan
            </div>
            <p className="brand-tagline">Discover Knowledge with Nirali Prakashan.</p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.282 0-4.402-.661-6.186-1.809.324.037.636.05.973.05 1.883 0 3.616-.636 5.001-1.721-1.771-.037-3.255-1.197-3.767-2.793.249.037.499.062.761.062.361 0 .724-.05 1.061-.137-1.847-.374-3.23-1.995-3.23-3.953v-.05c.537.299 1.16.486 1.82.511-1.086-.722-1.797-1.957-1.797-3.353 0-.748.199-1.434.548-2.032 1.983 2.443 4.964 4.04 8.306 4.215-.062-.3-.1-.611-.1-.923 0-2.22 1.796-4.028 4.028-4.028 1.16 0 2.207.486 2.943 1.272.91-.175 1.782-.512 2.556-.973-.299.935-.936 1.721-1.771 2.22.811-.088 1.597-.312 2.319-.624-.548.798-1.233 1.509-2.019 2.083z" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176v-2.058c0-.926.258-1.56 1.587-1.56h1.684v-2.86c-.82-.086-1.643-.13-2.467-.13-2.444 0-4.122 1.492-4.122 4.231v2.355h-2.747v3.209h2.747v8.202c.536.074 1.074.113 1.619.116.544-.002 1.075-.042 1.699-.116z" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Footer Navigation */}
          <div className="footer-nav-container">
            {/* Books Column */}
            <motion.div className="footer-column" variants={itemVariants}>
              <h3 className="footer-column-title">Books</h3>
              <ul className="footer-nav-list">
                <li><a href="#" className="footer-nav-link">New Arrivals</a></li>
                <li><a href="#" className="footer-nav-link">Best Sellers</a></li>
                <li><a href="#" className="footer-nav-link">Academic</a></li>
                <li><a href="#" className="footer-nav-link">Fiction</a></li>
                <li><a href="#" className="footer-nav-link">Non-Fiction</a></li>
              </ul>
            </motion.div>
            
            {/* Company Column */}
            <motion.div className="footer-column" variants={itemVariants}>
              <h3 className="footer-column-title">Company</h3>
              <ul className="footer-nav-list">
                <li><a href="#" className="footer-nav-link">About Us</a></li>
                <li><a href="#" className="footer-nav-link">Authors</a></li>
                <li><a href="#" className="footer-nav-link">Careers</a></li>
                <li><a href="#" className="footer-nav-link">Press</a></li>
                <li><a href="#" className="footer-nav-link">Contact Us</a></li>
              </ul>
            </motion.div>
            
            {/* Support Column */}
            <motion.div className="footer-column" variants={itemVariants}>
              <h3 className="footer-column-title">Support</h3>
              <ul className="footer-nav-list">
                <li><a href="#" className="footer-nav-link">FAQs</a></li>
                <li><a href="#" className="footer-nav-link">Shipping & Returns</a></li>
                <li><a href="#" className="footer-nav-link">Order Status</a></li>
                <li><a href="#" className="footer-nav-link">Payment Options</a></li>
                <li><a href="#" className="footer-nav-link">Customer Service</a></li>
              </ul>
            </motion.div>
            
            {/* Legal Column */}
            <motion.div className="footer-column" variants={itemVariants}>
              <h3 className="footer-column-title">Legal</h3>
              <ul className="footer-nav-list">
                <li><a href="#" className="footer-nav-link">Privacy Policy</a></li>
                <li><a href="#" className="footer-nav-link">Terms of Service</a></li>
                <li><a href="#" className="footer-nav-link">Cookie Policy</a></li>
                <li><a href="#" className="footer-nav-link">Accessibility</a></li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="copyright">© {new Date().getFullYear()} Nirali Prakashan. All rights reserved.</div>
          <div className="bottom-links">
            <a href="#" className="bottom-link">Privacy</a>
            <a href="#" className="bottom-link">Terms</a>
            <a href="#" className="bottom-link">Sitemap</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;