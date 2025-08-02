import React from 'react';
import { CarModel } from '../types/car';
import { Fuel, Gauge, Users, Info } from 'lucide-react';

interface CarCardProps {
  car: CarModel;
  onCarSelect: (car: CarModel) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onCarSelect }) => {
  return (
    <div 
      onClick={() => onCarSelect(car)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 group overflow-hidden"
    >
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
        <img 
          src={car.image} 
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
          {car.category}
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Info className="h-4 w-4 text-gray-600" />
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {car.name}
          </h3>
          <span className="text-sm text-gray-500 font-medium">{car.brand}</span>
        </div>
        
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="flex items-center space-x-1">
            <Fuel className="h-4 w-4 text-gray-400" />
            <span className="text-xs text-gray-600">
              {car.variants[0]?.fuelType || 'Petrol'}
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Gauge className="h-4 w-4 text-gray-400" />
            <span className="text-xs text-gray-600">
              {car.variants[0]?.mileage || 'N/A'} km/l
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4 text-gray-400" />
            <span className="text-xs text-gray-600">
              {car.specifications.seatingCapacity} Seater
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-lg font-bold text-blue-600">
              ₹{car.startingPrice.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">{car.variants.length} Variants</p>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
              View Details →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;