import React, { useState } from 'react';
import ColorPicker from './ColorPicker.jsx';
import { formatPrice } from '../utils/format.js';

function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState('yellow');
  const popularity = (product.popularityScore * 5).toFixed(1);
  
  const colorNames = {
    yellow: 'Yellow Gold',
    rose: 'Rose Gold',
    white: 'White Gold'
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="relative bg-gray-50 p-6">
        <img
          src={product.images[selectedColor]}
          alt={product.name}
          className="w-full h-72 object-contain"
        />
      </div>
      
      <div className="p-6">
        {/* Product Title */}
        <h3 className="text-sm font-normal text-gray-900 mb-3" style={{ fontFamily: 'Montserrat-Medium', fontSize: '15px' }}>
          {product.name}
        </h3>
        
        {/* Price */}
        <p className="text-xs font-normal text-gray-900 mb-3" style={{ fontFamily: 'Montserrat-Regular', fontSize: '15px' }}>
          {formatPrice(product.price)}
        </p>
        
        {/* Weight */}
        <p className="text-xs text-gray-600 mb-3" style={{ fontFamily: 'Avenir-Book', fontSize: '13px' }}>
          Weight: {product.weight}g
        </p>
        
        {/* Color Picker */}
        <div className="mb-3">
          <ColorPicker
            selectedColor={selectedColor}
            onColorChange={setSelectedColor}
          />
        </div>
        
        {/* Color Name */}
        <p className="text-sm font-normal text-gray-700 mb-" style={{ fontFamily: 'Avenir-Book', fontWeight: 400, fontSize: '12px' }}>
          {colorNames[selectedColor]}
        </p>
        
        {/* Star Rating */}
        <div className="flex items-center gap-2">
          <div className="flex" style={{ color: '#E6CA97' }}>
            {[...Array(5)].map((_, i) => (
              <span key={i} style={{ fontSize: '22px' }} className="text-lg">★</span>
            ))}
          </div>
          <span className="text-sm font-medium text-gray-900" style={{ fontFamily: 'Avenir-Book', fontWeight: 500, fontSize: '14px' }}>
            {popularity}/5
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;