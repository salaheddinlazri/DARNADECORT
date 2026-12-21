import React from 'react';
import ProductCard from './ProductCard';
export default function ProductCard({ product, onView, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl border border-[#EAE3DA] overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div
        onClick={() => onView(product)}
        className="h-60 overflow-hidden cursor-pointer bg-[#F3EFE9]"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#8C8178] font-medium">
            {product.category}
          </span>
          <h3
            onClick={() => onView(product)}
            className="font-serif-title text-lg font-semibold mt-1 cursor-pointer hover:text-[#B85D3B]"
          >
            {product.name}
          </h3>
          <p className="text-[#B85D3B] font-semibold mt-2">
            {product.price} MAD
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-5">
          <button
            onClick={() => onView(product)}
            className="py-2.5 px-4 rounded-xl border border-[#DFD6CB] text-sm font-medium text-[#2C2825] hover:bg-[#FAF8F5] transition-colors"
          >
            Voir
          </button>
          <button
            onClick={() => onAddToCart(product, 1)}
            className="py-2.5 px-4 rounded-xl bg-[#B85D3B] hover:bg-[#9E4B2D] text-white text-sm font-medium transition-colors"
          >
            + Panier
          </button>
        </div>
      </div>
    </div>
  );
}