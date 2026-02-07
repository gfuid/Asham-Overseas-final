
import React, { useState } from 'react';
import { PRODUCTS } from '../constants.tsx';
import ProductCard from './ProductCard.tsx';
import { ProductUse, Material } from '../types.ts';

const Products: React.FC = () => {
  const [useFilter, setUseFilter] = useState<ProductUse | 'All'>('All');
  const [materialFilter, setMaterialFilter] = useState<Material | 'All'>('All');

  const uses: (ProductUse | 'All')[] = ['All', 'Home', 'Hotel', 'Hospital', 'Commercial'];
  const materials: (Material | 'All')[] = ['All', 'Cotton', 'Polyester', 'Velvet', 'Jute', 'Flannel'];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchUse = useFilter === 'All' || p.uses.includes(useFilter as ProductUse);
    const matchMaterial = materialFilter === 'All' || p.material === materialFilter;
    return matchUse && matchMaterial;
  });

  return (
    <section id="products" className="py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-indigo-600 font-bold tracking-widest uppercase text-xs">Signature Collections</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4 md:mb-6">Industrial Grade Textiles</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            From Panipat's leading manufacturer - premium linens and designer upholstery engineered for durability and luxury.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100 mb-8 md:mb-12 flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center justify-between">
          <div className="flex flex-col w-full md:w-auto overflow-hidden">
            <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-tighter mb-3">Filter by Use</label>
            <div className="flex flex-nowrap overflow-x-auto pb-2 gap-2 scrollbar-hide no-scrollbar">
              {uses.map(u => (
                <button
                  key={u}
                  onClick={() => setUseFilter(u)}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all whitespace-nowrap ${useFilter === u ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
          <div className="hidden md:block w-px h-12 bg-slate-100"></div>
          <div className="flex flex-col w-full md:w-auto overflow-hidden">
            <label className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-tighter mb-3">Filter by Material</label>
            <div className="flex flex-nowrap overflow-x-auto pb-2 gap-2 scrollbar-hide no-scrollbar">
              {materials.map(m => (
                <button
                  key={m}
                  onClick={() => setMaterialFilter(m)}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all whitespace-nowrap ${materialFilter === m ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <i className="fas fa-search text-4xl mb-4 opacity-20"></i>
            <p className="text-xl">No products match your filters.</p>
          </div>
        )}

        <div className="mt-16 md:mt-20 bg-indigo-900 rounded-2xl md:rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Need a Custom Wholesale Catalog?</h3>
          <p className="text-sm md:text-lg text-indigo-200 mb-8 max-w-xl mx-auto">
            We provide specialized manufacturing for large hotel projects and hospital chains with custom specifications.
          </p>
          <a href="#enquire" className="inline-block bg-white text-indigo-900 px-8 md:px-10 py-3 md:py-4 rounded-full font-bold hover:bg-indigo-50 transition-all shadow-xl text-sm md:text-base">
            Request Industrial Catalog
          </a>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </section>
  );
};

export default Products;
