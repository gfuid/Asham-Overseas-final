
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-3xl font-bold serif text-indigo-900 leading-none">Asham®</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Make your home beautiful</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              Leading Panipat-based manufacturer since 2012, specializing in premium linens for home, hospitality, and healthcare sectors.
            </p>
            <div className="flex gap-4">
              {['facebook', 'instagram', 'linkedin', 'whatsapp'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors text-sm">Company Profile</a></li>
              <li><a href="#products" className="text-slate-600 hover:text-indigo-600 transition-colors text-sm">Products</a></li>
              <li><a href="#about" className="text-slate-600 hover:text-indigo-600 transition-colors text-sm">About Us</a></li>
              <li><a href="#reviews" className="text-slate-600 hover:text-indigo-600 transition-colors text-sm">Customer Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Contact Details</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-600 text-sm">
                <i className="fas fa-map-marker-alt text-indigo-600 mt-1"></i>
                <span>396 A-Block, Ansal Sushant City, Panipat - 132103, Haryana, India</span>
              </li>
              <li className="flex gap-3 text-slate-600 text-sm">
                <i className="fas fa-envelope text-indigo-600 mt-1"></i>
                <span>info@ashamoverseas.com</span>
              </li>
              <li className="flex gap-3 text-slate-600 text-sm">
                <i className="fas fa-phone text-indigo-600 mt-1"></i>
                <span>08046070204</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Compliance</h4>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">GST Registration</div>
                <div className="text-sm font-bold text-slate-700">06BBHPC4754L1ZJ</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Import Export Code</div>
                <div className="text-sm font-bold text-slate-700">BBHPC4754L</div>
              </div>
              <img src="https://via.placeholder.com/150x50?text=GST+Verified" alt="Compliance" className="opacity-50 grayscale mt-2" />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © 2026 Asham Overseas. Panipat, Haryana. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 hover:text-indigo-600 text-xs transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-indigo-600 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-indigo-600 text-xs transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
