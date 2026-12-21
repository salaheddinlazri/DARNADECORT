import React from 'react';
import ProductCard from '../components/ProductCard';

export default function ShopPage({
  products,
  categories,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  openProductDetail,
  addToCart,
}) {
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      activeCategory === 'Tous' || p.category === activeCategory;
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="font-serif-title text-4xl font-bold text-[#2C2825]">
          Notre Boutique
        </h1>
        <p className="text-[#6E655E] mt-2">
          Explorez notre collection d’objets décoratifs conçus pour créer un
          intérieur apaisant et moderne.
        </p>
      </div>

      {/* Recherche & Filtres */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un article..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#DFD6CB] text-sm focus:outline-none focus:border-[#B85D3B]"
          />
          <span className="absolute left-3.5 top-2.5 text-[#8C8178]">🔍</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-[#B85D3B] text-white shadow-sm'
                  : 'bg-[#F0EAE2] text-[#5C544E] hover:bg-[#E5DCD0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grille Catalogue */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#EAE3DA]">
          <p className="text-[#6E655E]">
            Aucun article ne correspond à votre recherche.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onView={openProductDetail}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
