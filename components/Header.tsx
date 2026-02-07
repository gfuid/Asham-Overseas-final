
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setIsMenuOpen(false);
        // Small delay to allow menu closing animation to start/finish if needed, 
        // though visibility classes handle click blocking.
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 10);
      }
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[70] transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur shadow-md py-2' : 'bg-transparent py-4 md:py-6'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className={`text-xl md:text-2xl font-bold serif leading-none ${isScrolled || isMenuOpen ? 'text-indigo-900' : 'text-white'}`}>Asham®</span>
            <span className={`text-[8px] md:text-[10px] uppercase tracking-widest ${isScrolled || isMenuOpen ? 'text-slate-500' : 'text-slate-200'}`}>Make your home beautiful</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-semibold hover:text-indigo-600 transition-colors ${isScrolled ? 'text-slate-700' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#enquire" 
              onClick={(e) => handleLinkClick(e, '#enquire')}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30"
            >
              Enquire Now
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-black/5 z-[80]" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} ${isScrolled || isMenuOpen ? 'text-indigo-900' : 'text-white'}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-white z-[60] md:hidden transition-all duration-500 flex flex-col ${isMenuOpen ? 'translate-x-0 mobile-menu-open' : 'translate-x-full mobile-menu-closed'}`}>
          <div className="flex-1 flex flex-col justify-center px-8 space-y-8">
            {navLinks.map((link, idx) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-3xl font-bold text-slate-900 transition-all duration-500 ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
            <div className={`pt-8 border-t border-slate-100 transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`} style={{ transitionDelay: '400ms' }}>
              <a 
                href="#enquire" 
                className="inline-block bg-indigo-600 text-white px-10 py-4 rounded-full text-lg font-bold shadow-xl shadow-indigo-100"
                onClick={(e) => handleLinkClick(e, '#enquire')}
              >
                Enquire Now
              </a>
              <div className="mt-12 flex gap-6 text-slate-400">
                <i className="fab fa-instagram text-xl"></i>
                <i className="fab fa-facebook text-xl"></i>
                <i className="fab fa-linkedin text-xl"></i>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Background Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[50] md:hidden" 
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Header;
