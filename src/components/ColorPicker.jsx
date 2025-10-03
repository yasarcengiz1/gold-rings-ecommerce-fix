import React from 'react';

function ColorPicker({ selectedColor, onColorChange }) {
  const colors = [
    { name: 'yellow', hex: '#E6CA97', label: 'Yellow Gold' },
    { name: 'white', hex: '#D9D9D9', label: 'White Gold' },
    { name: 'rose', hex: '#E1A4A9', label: 'Rose Gold' }
  ];

  return (
    <div className="flex gap-2">
      {colors.map(color => (
        <button
          key={color.name}
          onClick={() => onColorChange(color.name)}
          className={`w-8 h-8 rounded-full border-2 transition-all ${
            selectedColor === color.name
              ? 'border-amber-600 scale-110'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          style={{ backgroundColor: color.hex }}
          title={color.label}
          aria-label={color.label}
        />
      ))}
    </div>
  );
}

export default ColorPicker;