"use client";
import { useState } from 'react';
import Link from "next/link";
const Navbar = () => {
  const [isPagesOpen, setIsPagesOpen] = useState(false);

  // Smooth scroll function
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="sticky top-0 left-0 right-0 flex items-center justify-between px-6 py-4 max-w-full bg-white/80 backdrop-blur-md z-[100] border-b border-gray-100">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
        </div>
        <span className="text-2xl font-bold text-gray-900">Base</span>
      </div>

      {/* Desktop Links - IDs added here */}
      <div className="hidden lg:flex items-center gap-8 text-gray-600 font-medium">
        <Link href="/" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-blue-600 transition-colors">Home</Link>
        <a href="#AboutSection" onClick={(e) => scrollToSection(e, 'AboutSection')} className="hover:text-blue-600 transition-colors">About</a>
        <a href="#Features" onClick={(e) => scrollToSection(e, 'Features')} className="hover:text-blue-600 transition-colors">Features</a>
        <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-blue-600 transition-colors">Pricing</a>
        
        {/* Pages Dropdown */}
        <div 
          className="relative group cursor-pointer py-2"
          onMouseEnter={() => setIsPagesOpen(true)}
          onMouseLeave={() => setIsPagesOpen(false)}
        >
          <div className="flex items-center gap-1 hover:text-blue-600">
            Pages 
            <svg className={`w-4 h-4 transition-transform ${isPagesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {isPagesOpen && (
            <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-4 z-[100]">
              <a href="#BlogSection" onClick={(e) => scrollToSection(e, 'BlogSection')} className="block px-6 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">Blog Grids</a>
              <a href="#signin" className="block px-6 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">Sign In</a>
              <a href="#signup" className="block px-6 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">Sign Up</a>
            </div>
          )}
        </div>

        <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-blue-600 transition-colors">Support</a>
      </div>

      {/* Action Buttons */}
      <div className="hidden lg:flex items-center gap-6">
        <button className="text-gray-900 font-semibold"> <Link href="/signin">Sign In</Link></button>
        <button className="bg-blue-600 text-white px-7 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-colors">
<Link href="/signup">Sign Up</Link>        </button>
      </div>
    </nav>
  );
};

export default Navbar;