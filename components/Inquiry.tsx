
import React, { useState } from 'react';

const Inquiry: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    details: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been sent. Our team will contact you within 2 hours.");
    setFormData({ name: '', phone: '', details: '' });
  };

  return (
    <section id="enquire" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-6 md:p-16 text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="grid grid-cols-10 h-full">
              {[...Array(100)].map((_, i) => (
                <div key={i} className="border border-white/20"></div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 relative z-10">
            <div>
              <span className="text-indigo-400 font-bold tracking-widest uppercase text-xs">Partner with us</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6 md:mb-8 leading-tight">Let's Discuss Your Wholesale Requirements</h2>
              <p className="text-slate-400 text-base md:text-lg mb-8 md:mb-12">
                Whether it's for a hotel chain, hospital, or retail business, we provide the best deals on bulk orders.
                Experience Panipat's quality at competitive factory pricing.
              </p>

              <div className="space-y-6 md:space-y-8">
                <div className="flex items-center gap-4 md:gap-6 group">
                  <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <i className="fas fa-phone-alt text-lg md:text-2xl"></i>
                  </div>
                  <div>
                    <div className="text-[10px] md:text-sm text-slate-400 font-medium uppercase tracking-wider">Direct Call</div>
                    <div className="text-lg md:text-xl font-bold">08046070204</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6 group">
                  <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <i className="fas fa-envelope text-lg md:text-2xl"></i>
                  </div>
                  <div>
                    <div className="text-[10px] md:text-sm text-slate-400 font-medium uppercase tracking-wider">Email Inquiry</div>
                    <div className="text-lg md:text-xl font-bold truncate max-w-[200px] sm:max-w-none">info@ashamoverseas.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6 group">
                  <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <i className="fas fa-map-marker-alt text-lg md:text-2xl"></i>
                  </div>
                  <div>
                    <div className="text-[10px] md:text-sm text-slate-400 font-medium uppercase tracking-wider">Visit Factory</div>
                    <div className="text-sm md:text-lg font-medium leading-snug">396 A-Block, Ansal Sushant City,<br />Panipat - 132103, Haryana</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl md:rounded-[2rem] p-6 md:p-10 text-slate-900 shadow-2xl">
              <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8">Send Bulk Enquiry</h3>
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <label className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 md:px-5 md:py-4 focus:ring-2 focus:ring-indigo-600 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Phone Number</label>
                  <div className="flex gap-2">
                    <div className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-3 md:px-4 md:py-4 text-slate-400 font-medium text-sm">+91</div>
                    <input
                      required
                      type="tel"
                      placeholder="9999999999"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 md:px-5 md:py-4 focus:ring-2 focus:ring-indigo-600 outline-none transition-all text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Requirement Details</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us what you are looking for..."
                    value={formData.details}
                    onChange={e => setFormData({ ...formData, details: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 md:px-5 md:py-4 focus:ring-2 focus:ring-indigo-600 outline-none transition-all resize-none text-sm"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white font-bold py-4 md:py-5 rounded-xl md:rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-3 text-sm md:text-base"
                >
                  Send Enquiry
                  <i className="fas fa-arrow-right"></i>
                </button>
              </form>
              <div className="mt-4 md:mt-6 text-center text-[10px] md:text-xs text-slate-400">
                <i className="fas fa-shield-alt mr-2"></i> Verified B2B Partner Portal
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Inquiry;
