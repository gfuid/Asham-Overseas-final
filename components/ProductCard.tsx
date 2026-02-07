
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden bg-slate-100">
        {imgError ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
            <i className="fas fa-image text-4xl mb-2"></i>
            <span className="text-[10px] font-bold uppercase tracking-widest">Image not available</span>
          </div>
        ) : (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        )}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {product.uses.map(use => (
            <span key={use} className="bg-white/90 backdrop-blur-sm text-indigo-900 text-[10px] font-bold uppercase px-2 py-1 rounded shadow-sm">
              {use}
            </span>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <button className="w-full bg-white text-indigo-900 py-3 rounded-lg font-bold text-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
            View Details
          </button>
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-indigo-600 text-xs font-bold uppercase tracking-wider">{product.category}</span>
          <span className="text-slate-400 text-xs">{product.material}</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{product.name}</h3>
        <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed flex-1">
          {product.description}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
