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
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Thank you for subscribing to our newsletter!');
      setEmail('');
    } catch (error) {
      alert('Failed to subscribe. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 w-full">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/*About Us*/}
          <div className="text-center md:text-left">
            <h3 className="text-white font-bold mb-6 text-lg">ABOUT US</h3>
            <p className="mb-6 leading-relaxed">Discover the world of Apple — the latest iPhones, MacBooks, and more, all in one place. Premium tech, trusted service, and unbeatable deals — only at E-commerce Store.</p>
            <div className="flex justify-center md:justify-start space-x-4">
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
          <div className="text-center md:text-left">
            <h3 className="text-white font-bold mb-6 text-lg">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-white transition block">Home Page</Link></li>
              <li><Link to="/products" className="hover:text-white transition block">All Products</Link></li>
              <li><Link to="/contact" className="hover:text-white transition block">Contact</Link></li>
              <li><Link to="/sign-in" className="hover:text-white transition block">My Account</Link></li>
              <li>
                <Link to="/cart" className="flex items-center justify-center md:justify-start space-x-2 hover:text-white transition">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Cart {totalItems > 0 && `(${totalItems})`}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Subscribe Newsletter */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-bold mb-6 text-lg">SUBSCRIBE NEWSLETTER</h3>
            <p className="mb-6 leading-relaxed">Get all the latest information on events, sales and offers. Sign up for newsletter:</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Subscribing...' : 'SUBSCRIBE'}
              </button>
            </form>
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