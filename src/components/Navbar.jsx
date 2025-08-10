import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import { FiShoppingCart, FiMenu, FiX, FiBox } from "react-icons/fi";

const Navbar = () => {
  const { cartItems } = useContext(CartContext);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [isOpen, setIsOpen] = useState(false);

  return (
  <nav className="bg-white shadow-sm px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between sticky top-0 z-50 border-b border-gray-200">
      {/* Logo */}
  <Link to="/" className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-gray-900 hover:text-blue-600 transition">
        <FiBox size={28} className="drop-shadow" />
        <span className="tracking-wide">MyShop</span>
      </Link>

      {/* Desktop Menu */}
  <ul className="hidden md:flex space-x-4 sm:space-x-8 items-center">
        <li>
          <Link to="/" className="hover:text-blue-600 text-base sm:text-lg font-medium transition text-gray-900">
            Home
          </Link>
        </li>
        <li>
          <Link to="/" className="hover:text-blue-600 text-base sm:text-lg font-medium transition text-gray-900">
            Shop
          </Link>
        </li>
        <li className="relative">
          <Link to="/cart" className="flex items-center gap-2 hover:text-blue-600 text-base sm:text-lg font-medium transition text-gray-900">
            <FiShoppingCart size={22} className="hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-3 -right-4 cart-badge-animate bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full shadow border border-white">
                {cartCount}
              </span>
            )}
          </Link>
        </li>
      </ul>

      {/* Mobile Menu Icon */}
      <button
        className="md:hidden text-2xl sm:text-3xl text-gray-900 hover:text-blue-600 transition"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-12 sm:top-14 left-0 w-full bg-white shadow-lg p-4 sm:p-6 flex flex-col space-y-3 sm:space-y-4 md:hidden z-50 rounded-b-xl border-t border-gray-200">
          <Link to="/" className="text-gray-900 text-base sm:text-lg font-medium hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/" className="text-gray-900 text-base sm:text-lg font-medium hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Shop</Link>
          <Link to="/cart" className="flex items-center gap-2 text-gray-900 text-base sm:text-lg font-medium hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>
            <FiShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full shadow border border-white animate-bounce">
                {cartCount}
              </span>
            )}
            Cart
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
