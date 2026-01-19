// src/components/Navbar.tsx
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="w-full p-6 sm:px-16 sm:py-8 flex bg-white items-center justify-between relative">
      {/* Left: Logo */}
      <div className="flex items-center gap-1">
        <img src="logo.png" alt="logo" className="w-6 h-6 align-middle" />
        <h1 className="text-lg font-bold">/sales@reelers.io</h1>
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex gap-8 text-lg font-medium ">
        <li><a href="#">Product .</a></li>
        <li><a href="#">Solution  .</a></li>
        <li><a href="#">Pricing  .</a></li>
        <li><a href="#">Developers </a></li>
      </ul>

      {/* Right Session */}
      <div className="items-center gap-3 space-x-2 hidden md:block">
        <button className="  text-lg px-4 py-1">
         Log In
        </button>
        <button className="bg-[#000000] text-[#ffffff] rounded-full px-6 py-2 ">Get in Now- It's Free </button>
      </div>

      {/* Hamburger (Mobile Only) */}
      <div className="md:hidden">
        <button onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Sidebar */}
      {isMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-[#e1e5ea] bg-opacity-50 z-40"
            onClick={closeMenu}
          ></div>

          {/* Sidebar */}
          <div className="fixed top-0 right-0 w-3/4 max-w-sm h-full bg-white shadow-lg z-50 p-6 transform transition-transform duration-300 ease-in-out">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Menu</h2>
              <button onClick={closeMenu}>
                <X size={24} />
              </button>
            </div>

            <ul className="flex flex-col gap-6 text-base font-medium">
              <li><a href="#" onClick={closeMenu}>Product</a></li>
              <li><a href="#" onClick={closeMenu}>Solution</a></li>
              <li><a href="#" onClick={closeMenu}>Pricing</a></li>
              <li><a href="#" onClick={closeMenu}>Developers</a></li>
               <button className="border border-[#e1e5ea] rounded-full text-lg px-4 py-1">
         Log In
        </button>
        <button className="bg-[#01d27e] rounded-full px-6 py-2 ">Get in Now - It's Free </button>
      
            </ul>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;