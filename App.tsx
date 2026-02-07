
import React from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Products from './components/Products.tsx';
import About from './components/About.tsx';
import Reviews from './components/Reviews.tsx';
import Inquiry from './components/Inquiry.tsx';
import Footer from './components/Footer.tsx';
import AIConsultant from './components/AIConsultant.tsx';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        
        {/* Quality Bar */}
        <div className="bg-indigo-900 py-6">
          <div className="container mx-auto px-4 overflow-hidden">
            <div className="flex whitespace-nowrap animate-marquee items-center gap-12 text-indigo-200/40 font-bold uppercase tracking-[0.3em] text-sm">
              <span>Premium Bedding • Hotel Linens • Hospital Fabrics • Upholstery • Designer Curtains • Made in Panipat • Global Delivery • Export Quality • Pure Cotton • Industrial Durability •</span>
              <span>Premium Bedding • Hotel Linens • Hospital Fabrics • Upholstery • Designer Curtains • Made in Panipat • Global Delivery • Export Quality • Pure Cotton • Industrial Durability •</span>
            </div>
          </div>
        </div>

        <Products />
        <About />
        <Reviews />
        <Inquiry />
      </main>
      <Footer />
      <AIConsultant />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        
        .animate-fadeIn { animation: fadeIn 0.8s ease-out forwards; }
        .animate-slideUp { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-marquee { display: flex; animation: marquee 30s linear infinite; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        
        html { 
          scroll-behavior: smooth; 
          scroll-padding-top: 80px;
        }

        /* Responsive spacing for fixed header */
        @media (max-width: 768px) {
          html {
            scroll-padding-top: 70px;
          }
        }

        /* Prevent hidden mobile menu from blocking clicks */
        .mobile-menu-closed {
          pointer-events: none;
          visibility: hidden;
        }
        .mobile-menu-open {
          pointer-events: auto;
          visibility: visible;
        }
      `}} />
    </div>
  );
};

export default App;
