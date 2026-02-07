import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // API Key Access (Vite style)
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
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
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4 md:py-6'
          }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Brand Logo */}
          <div className="flex flex-col relative z-[110]">
            <span className={`text-xl md:text-2xl font-bold transition-colors duration-300 ${isScrolled || isMenuOpen ? 'text-indigo-900' : 'text-white'
              }`}>
              Asham®
            </span>
            <span className={`text-[8px] md:text-[10px] uppercase tracking-widest transition-colors duration-300 ${isScrolled || isMenuOpen ? 'text-slate-500' : 'text-slate-200'
              }`}>
              Make your home beautiful
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-semibold hover:text-indigo-600 transition-colors ${isScrolled ? 'text-slate-700' : 'text-white'
                  }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#enquire"
              onClick={(e) => handleLinkClick(e, '#enquire')}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg"
            >
              Enquire Now
            </a>
          </nav>

          {/* Mobile Toggle Button */}
          <button
            className={`md:hidden w-10 h-10 flex items-center justify-center rounded-full z-[110] transition-colors ${isMenuOpen ? 'bg-slate-100' : 'bg-black/5'
              }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} ${isScrolled || isMenuOpen ? 'text-indigo-900' : 'text-white'
              }`}></i>
          </button>
        </div>

        {/* Fullscreen Mobile Menu */}
        <div
          className={`fixed inset-0 bg-white z-[90] md:hidden transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <div className="flex flex-col h-full pt-24 px-8">
            <div className="flex flex-col space-y-6">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-4xl font-bold text-indigo-900 transition-all duration-500 ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                    }`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                  onClick={(e) => handleLinkClick(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div
              className={`mt-12 pt-8 border-t border-slate-100 transition-all duration-700 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              style={{ transitionDelay: '400ms' }}
            >
              <a
                href="#enquire"
                className="inline-block bg-indigo-600 text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl"
                onClick={(e) => handleLinkClick(e, '#enquire')}
              >
                Enquire Now
              </a>

              <div className="mt-12 flex gap-8 text-indigo-900/40">
                <i className="fab fa-instagram text-2xl hover:text-indigo-600"></i>
                <i className="fab fa-facebook text-2xl hover:text-indigo-600"></i>
                <i className="fab fa-linkedin text-2xl hover:text-indigo-600"></i>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;