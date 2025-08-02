import React from 'react';
import { CarModel } from '../types/car';
import { ArrowLeft, Wine as Engine, Fuel, Gauge, Users, Wrench, DollarSign } from 'lucide-react';

interface CarDetailsProps {
  car: CarModel;
  onBack: () => void;
}

const CarDetails: React.FC<CarDetailsProps> = ({ car, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back to Cars</span>
        </button>
        
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative h-80 bg-gradient-to-br from-gray-100 to-gray-200">
            <img 
              src={car.image} 
              alt={car.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h1 className="text-4xl font-bold">{car.name}</h1>
              <p className="text-xl opacity-90">{car.brand}</p>
            </div>
          </div>
          
          <div className="p-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Specifications</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Engine className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Engine</p>
                      <p className="font-semibold">{car.specifications.engine}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Wrench className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Power</p>
                      <p className="font-semibold">{car.specifications.power}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Gauge className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Torque</p>
                      <p className="font-semibold">{car.specifications.torque}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Seating</p>
                      <p className="font-semibold">{car.specifications.seatingCapacity} Seater</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Fuel className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Fuel Capacity</p>
                      <p className="font-semibold">{car.specifications.fuelCapacity}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className="h-6 w-6 bg-blue-600 rounded text-white flex items-center justify-center text-xs font-bold">
                      T
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Body Type</p>
                      <p className="font-semibold">{car.specifications.bodyType}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Variants</h2>
                <div className="space-y-4">
                  {car.variants.map((variant) => (
                    <div key={variant.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{variant.name}</h3>
                          <p className="text-gray-600">{variant.engineType}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1 text-blue-600">
                            <DollarSign className="h-4 w-4" />
                            <span className="text-xl font-bold">₹{variant.price.toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Fuel Type</p>
                          <p className="font-semibold text-sm">{variant.fuelType}</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Transmission</p>
                          <p className="font-semibold text-sm">{variant.transmission}</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Mileage</p>
                          <p className="font-semibold text-sm">{variant.mileage} km/l</p>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Key Features:</p>
                        <div className="flex flex-wrap gap-2">
                          {variant.features.map((feature, index) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;