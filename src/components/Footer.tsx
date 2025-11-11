import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { totalItems } = useCart();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      // Simulate newsletter subscription
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Thank you for subscribing to our newsletter!');
      setEmail('');
    } catch (error) {
      console.error('Error subscribing:', error);
      alert('Failed to subscribe. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer style={{ 
      backgroundColor: '#111827',
      color: '#9ca3af',
      padding: '40px 16px',
      width: '100%'
    }} className="bg-gray-900 text-gray-400 py-10 px-4 md:px-20">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/*About Us*/}
          <div>
            <h3 className="text-white font-bold mb-4">ABOUT US</h3>
            <p className="mb-4">Discover the world of Apple — the latest iPhones, MacBooks, and more, all in one place. Premium tech, trusted service, and unbeatable deals — only at E-commerce Store.</p>
            <div className="flex space-x-4 mt-4">
              <button type="button" className="p-2 border rounded-full text-white hover:bg-white hover:text-black transition" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </button>
              <button type="button" className="p-2 border rounded-full text-white hover:bg-white hover:text-black transition" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </button>
              <button type="button" className="p-2 border rounded-full text-white hover:bg-white hover:text-black transition" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </button>
              <button type="button" className="p-2 border rounded-full text-white hover:bg-white hover:text-black transition" aria-label="WhatsApp">
                <MessageCircle className="h-5 w-5" />
              </button>
          </div>
          </div>
          

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">QUICK LINKS</h3>
            <ul className="space-y-2">
            <li><Link to="/" className="hover:text-white transition">Home Page</Link></li>
              <li><Link to="/products" className="hover:text-white transition">All Products</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
              <li><Link to="/sign-in" className="hover:text-white transition">My Account</Link></li>
            <li>
              <Link to="/cart" className="flex items-center space-x-2 hover:text-white transition">
                <ShoppingCart className="h-4 w-4" />
                <span>Cart {totalItems > 0 && `(${totalItems})`}</span>
              </Link>
            </li>
            
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-4">CONTACT INFO</h3>
            <p><strong>ADDRESS:</strong><br />E-Commerce Store, Kathmandu, Nepal</p>
            <p className="mt-2"><strong>PHONE:</strong><br />+977 9742858522</p>
            <p className="mt-2"><strong>EMAIL:</strong><br />Blaze123795@gmail.com@gmail.com</p>
          </div>

          {/* Subscribe Newsletter */}
          <div>
            <h3 className="text-white font-bold mb-4">SUBSCRIBE NEWSLETTER</h3>
            <p className="mb-4">Get all the latest information on events, sales and offers. Sign up for newsletter:</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-auto flex-1 px-4 py-2 rounded-full bg-gray-800 text-white placeholder-gray-400"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Subscribing...' : 'SUBSCRIBE'}
              </button>
            </form>
            <p className="mt-2"><strong>WORKING DAYS/HOURS:</strong><br />Sun - Friday / 10AM - 8PM</p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-400">
          &copy; E-Commerce Store {new Date().getFullYear()}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;