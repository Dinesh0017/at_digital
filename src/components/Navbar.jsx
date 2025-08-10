import React, { useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-primary text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-8" />
        </div>
        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-6 text-sm uppercase">
          <a
            href="/services"
            className="hover:text-secondary transition-colors duration-200"
          >
            Services
          </a>
          <a
            href="/about"
            className="hover:text-secondary transition-colors duration-200"
          >
            About Us
          </a>
          <a
            href="/contact"
            className="hover:text-secondary transition-colors duration-200"
          >
            Contact Us
          </a>
          <a
            href="/careers"
            className="hover:text-secondary transition-colors duration-200"
          >
            Careers
          </a>
        </nav>

        {/* Hamburger button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {/* Hamburger icon */}
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              // X icon when open
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              // Hamburger icon when closed
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu, show when open */}
      {isOpen && (
        <nav className="md:hidden bg-white px-6 pb-4 space-y-3 uppercase text-sm text-black">
          <a
            href="/"
            className="block hover:text-secondary transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="/services"
            className="block hover:text-secondary transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            Services
          </a>
          <a
            href="/about"
            className="block hover:text-secondary transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            About Us
          </a>
          <a
            href="/contact"
            className="block hover:text-secondary transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </a>
          <a
            href="/careers"
            className="block hover:text-secondary transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            Careers
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
