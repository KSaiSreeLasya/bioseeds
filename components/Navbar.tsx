
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm border-b border-stone-200' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <a href="#" className="text-2xl font-bold tracking-tighter text-[#11231D]">BIOSEED<span className="text-emerald-600">.</span></a>
          <div className="hidden md:flex gap-6 text-sm font-medium text-stone-600">
            <a href="#science" className="hover:text-emerald-700 transition-colors">Science</a>
            <a href="#concierge" className="hover:text-emerald-700 transition-colors">AI Concierge</a>
            <a href="#products" className="hover:text-emerald-700 transition-colors">Shop</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-medium text-stone-600 px-4 py-2 hover:bg-stone-100 rounded-full transition-colors">Log In</button>
          <button className="bg-[#11231D] text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-emerald-900 transition-all shadow-md active:scale-95">
            Get BioSeed
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
