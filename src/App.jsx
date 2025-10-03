import React, { useState, useEffect, useRef } from 'react';
import { fetchProducts } from './api.js';
import ProductCard from './components/ProductCard.jsx';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceMin: '',
    priceMax: '',
    popularityMin: ''
  });
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async (filterOverride) => {
    try {
      setLoading(true);
      setError(null);
      const activeFilters = filterOverride || filters;
      
      // Convert star rating (1-5) to popularity score (0-1) for backend
      const backendFilters = {
        priceMin: activeFilters.priceMin,
        priceMax: activeFilters.priceMax,
        popularityMin: activeFilters.popularityMin 
          ? (parseFloat(activeFilters.popularityMin) / 5).toString() 
          : ''
      };
      
      const data = await fetchProducts(backendFilters);
      setProducts(data);
    } catch (err) {
      setError('Failed to load products. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const applyFilters = () => {
    loadProducts();
  };

  const clearFilters = () => {
    const newFilters = { priceMin: '', priceMax: '', popularityMin: '' };
    setFilters(newFilters);
    loadProducts(newFilters);
  };

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-in-out;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .overflow-x-auto::-webkit-scrollbar {
          height: 8px;
        }
        .overflow-x-auto::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 10px;
        }
        .overflow-x-auto::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 10px;
        }
        .overflow-x-auto::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <header className="text-center mb-12">
          <h1 className="text-6xl font-bold text-amber-900 mb-4 tracking-tight" style={{ fontFamily: 'Avenir-Book', fontSize: '45px' }}>
            Product List
          </h1>
        </header>

        <div className="mb-12">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full flex items-center justify-between bg-gray-50 border border-gray-200 px-6 py-4 rounded-xl hover:bg-gray-100 transition"
          >
            <span className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Montserrat-Medium', fontSize: '18px' }}>
              Filter Products
            </span>
            <span className="text-2xl text-gray-600">
              {showFilters ? '▲' : '▼'}
            </span>
          </button>

          {showFilters && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 mt-4 shadow-sm animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Price ($)
                  </label>
                  <input
                    type="number"
                    name="priceMin"
                    value={filters.priceMin}
                    onChange={handleFilterChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Price ($)
                  </label>
                  <input
                    type="number"
                    name="priceMax"
                    value={filters.priceMax}
                    onChange={handleFilterChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                    placeholder="10000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Rating (1-5)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="1"
                    max="5"
                    name="popularityMin"
                    value={filters.popularityMin}
                    onChange={handleFilterChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                    placeholder="1"
                  />
                </div>
                <div className="flex items-end gap-3">
                  <button
                    onClick={applyFilters}
                    className="flex-1 bg-amber-700 hover:bg-amber-800 text-white font-medium py-3 px-6 rounded-lg transition-colors text-sm"
                  >
                    Apply
                  </button>
                  <button
                    onClick={clearFilters}
                    className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors border border-gray-300 text-sm"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
            <p className="mt-4 text-gray-600 font-light">Loading products...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
            <p className="text-red-800 font-medium">{error}</p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="relative">
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition border border-gray-200"
              aria-label="Scroll left"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto px-12 py-4 cursor-grab active:cursor-grabbing touch-pan-x md:px-12 px-4"
              style={{ 
                scrollbarWidth: 'thin',
                scrollbarColor: '#d1d5db #f3f4f6',
                WebkitOverflowScrolling: 'touch'
              }}
            >
              {products.map((product, index) => (
                <div key={product.name || index} className="flex-shrink-0 w-72">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition border border-gray-200"
              aria-label="Scroll right"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600 font-light">No products found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;