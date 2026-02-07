
import React from 'react';
import { TESTIMONIALS } from '../constants.tsx';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-indigo-600 font-bold tracking-widest uppercase text-xs">Trusted Choice</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">What Our Partners Say</h2>
          </div>
          <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
            <div className="text-3xl font-bold text-slate-900">4.2/5</div>
            <div>
              <div className="flex text-yellow-400 text-xs">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star-half-alt"></i>
              </div>
              <div className="text-[10px] text-slate-400 font-medium uppercase mt-1">Based on 50+ users</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className={`fas fa-star ${i >= t.rating ? 'opacity-20' : ''}`}></i>
                  ))}
                </div>
                <p className="text-slate-700 text-lg italic mb-8 leading-relaxed">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-50 pt-6">
                <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.location} • <span className="text-indigo-600 font-medium">{t.product}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
