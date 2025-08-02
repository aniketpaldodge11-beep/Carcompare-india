import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import BrandCard from './components/BrandCard';
import CarCard from './components/CarCard';
import CarDetails from './components/CarDetails';
import FilterPanel from './components/FilterPanel';
import { carBrands } from './data/carData';
import { CarBrand, CarModel } from './types/car';
import { TrendingUp, Award, Shield, Star } from 'lucide-react';

function App() {
  const [selectedBrand, setSelectedBrand] = useState<CarBrand | null>(null);
  const [selectedCar, setSelectedCar] = useState<CarModel | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrandFilter, setSelectedBrandFilter] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([300000, 2000000]);

  // Get all cars for filtering
  const allCars = useMemo(() => {
    return carBrands.flatMap(brand => brand.models);
  }, []);

  // Get unique categories and brands for filters
  const categories = useMemo(() => {
    return Array.from(new Set(allCars.map(car => car.category)));
  }, [allCars]);

  const brandNames = useMemo(() => {
    return Array.from(new Set(allCars.map(car => car.brand)));
  }, [allCars]);

  // Filter cars based on search and filters
  const filteredCars = useMemo(() => {
    let filtered = selectedBrand ? selectedBrand.models : allCars;
    
    if (searchTerm) {
      filtered = filtered.filter(car => 
        car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory) {
      filtered = filtered.filter(car => car.category === selectedCategory);
    }
    
    if (selectedBrandFilter) {
      filtered = filtered.filter(car => car.brand === selectedBrandFilter);
    }
    
    filtered = filtered.filter(car => 
      car.startingPrice >= priceRange[0] && car.startingPrice <= priceRange[1]
    );
    
    return filtered;
  }, [selectedBrand, allCars, searchTerm, selectedCategory, selectedBrandFilter, priceRange]);

  const handleBrandSelect = (brand: CarBrand) => {
    setSelectedBrand(brand);
    setSelectedCar(null);
  };

  const handleCarSelect = (car: CarModel) => {
    setSelectedCar(car);
  };

  const handleBack = () => {
    if (selectedCar) {
      setSelectedCar(null);
    } else if (selectedBrand) {
      setSelectedBrand(null);
    }
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedBrandFilter('');
    setPriceRange([300000, 2000000]);
  };

  if (selectedCar) {
    return <CarDetails car={selectedCar} onBack={handleBack} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
      />
      
      {/* Hero Section */}
      {!selectedBrand && (
        <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Perfect Car
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Compare the best Indian car brands, models, and variants
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-300" />
                <p className="text-sm font-medium">Latest Models</p>
              </div>
              <div className="text-center">
                <Award className="h-8 w-8 mx-auto mb-2 text-blue-300" />
                <p className="text-sm font-medium">Best Prices</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-blue-300" />
                <p className="text-sm font-medium">Trusted Reviews</p>
              </div>
              <div className="text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-blue-300" />
                <p className="text-sm font-medium">Expert Advice</p>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedBrand ? (
          <>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Car Brands</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore the top Indian automotive brands and discover their latest models with detailed specifications and pricing.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {carBrands.map((brand) => (
                <BrandCard
                  key={brand.id}
                  brand={brand}
                  onBrandSelect={handleBrandSelect}
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <button
                  onClick={handleBack}
                  className="text-blue-600 hover:text-blue-700 mb-2 transition-colors"
                >
                  ← Back to Brands
                </button>
                <h2 className="text-3xl font-bold text-gray-900">{selectedBrand.name} Models</h2>
                <p className="text-gray-600">{filteredCars.length} models available</p>
              </div>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-64 flex-shrink-0">
                <FilterPanel
                  categories={categories}
                  brands={brandNames}
                  selectedCategory={selectedCategory}
                  selectedBrand={selectedBrandFilter}
                  priceRange={priceRange}
                  onCategoryChange={setSelectedCategory}
                  onBrandChange={setSelectedBrandFilter}
                  onPriceRangeChange={setPriceRange}
                  onClearFilters={clearFilters}
                  isOpen={filterPanelOpen}
                  onToggle={() => setFilterPanelOpen(!filterPanelOpen)}
                />
              </div>
              
              <div className="flex-1">
                {filteredCars.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredCars.map((car) => (
                      <CarCard
                        key={car.id}
                        car={car}
                        onCarSelect={handleCarSelect}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No cars found matching your criteria.</p>
                    <button
                      onClick={clearFilters}
                      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;