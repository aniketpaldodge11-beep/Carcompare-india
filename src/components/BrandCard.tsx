import React from 'react';
import { CarBrand } from '../types/car';

interface BrandCardProps {
  brand: CarBrand;
  onBrandSelect: (brand: CarBrand) => void;
}

const BrandCard: React.FC<BrandCardProps> = ({ brand, onBrandSelect }) => {
  return (
    <div 
      onClick={() => onBrandSelect(brand)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 group"
    >
      <div className="p-6">
        <div className="flex items-center space-x-4 mb-4">
          <img 
            src={brand.logo} 
            alt={`${brand.name} logo`}
            className="w-16 h-16 object-cover rounded-lg"
          />
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {brand.name}
            </h3>
            <p className="text-sm text-gray-600">{brand.models.length} Models</p>
          </div>
        </div>
        <p className="text-gray-700 text-sm leading-relaxed">
          {brand.description}
        </p>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-600">Starting from</span>
            <span className="text-lg font-bold text-blue-600">
              ₹{Math.min(...brand.models.map(m => m.startingPrice)).toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandCard;