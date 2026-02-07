
import React, { useState, useEffect } from 'react';

const SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1558583082-409143c794ca?auto=format&fit=crop&q=80&w=1920",
    alt: "Industrial Textile Weaving Machinery"
  },
  {
    url: "https://images.unsplash.com/photo-1551250935-64906969472e?auto=format&fit=crop&q=80&w=1920",
    alt: "High-Speed Thread Weaving"
  },
  {
    url: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=1920",
    alt: "Modern Textile Loom Facility"
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToId = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-[90vh] md:h-screen flex items-center overflow-hidden scroll-mt-20">
      {/* Image Slider Background */}
      <div className="absolute inset-0 z-0 bg-slate-900">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.url}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img 
              src={slide.url} 
              alt={slide.alt} 
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://images.unsplash.com/photo-1558583082-409143c794ca?auto=format&fit=crop&q=80&w=1920';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <span className="inline-block animate-fadeIn text-indigo-400 font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-6">
            Established 2012 • Panipat, Haryana
          </span>
          <h1 className="animate-slideUp text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
            Weaving Luxury into Every <span className="text-indigo-400">Thread.</span>
          </h1>
          <p className="animate-slideUp delay-100 text-slate-300 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl">
            Asham Overseas is Panipat's premier manufacturer of high-performance linens and upholstery for luxury hotels, modern hospitals, and designer homes.
          </p>
          <div className="animate-slideUp delay-200 flex flex-wrap gap-4">
            <a 
              href="#products" 
              onClick={(e) => scrollToId(e, 'products')}
              className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 text-sm md:text-base"
            >
              Explore Collections
            </a>
            <a 
              href="#enquire" 
              onClick={(e) => scrollToId(e, 'enquire')}
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all text-sm md:text-base"
            >
              Bulk Inquiry
            </a>
          </div>
        </div>
      </div>

      {/* Slider Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-12 h-1 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-indigo-500 w-16' : 'bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Floating features for desktop view */}
      <div className="absolute bottom-12 right-6 md:right-12 hidden md:flex flex-col gap-4 animate-fadeIn delay-300">
        <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-lg text-white/80 text-xs">
          <i className="fas fa-check-circle text-indigo-400"></i>
          <span className="font-medium">100% Quality Assurance</span>
        </div>
        <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-lg text-white/80 text-xs">
          <i className="fas fa-truck text-indigo-400"></i>
          <span className="font-medium">Global Export Delivery</span>
        </div>
        <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-lg text-white/80 text-xs">
          <i className="fas fa-award text-indigo-400"></i>
          <span className="font-medium">Panipat Heritage</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
