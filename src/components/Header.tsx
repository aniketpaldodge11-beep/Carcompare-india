import React from 'react';
import { Car, Search, Menu, X } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  mobileMenuOpen: boolean;
  onMobileMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  searchTerm, 
  onSearchChange, 
  mobileMenuOpen, 
  onMobileMenuToggle 
}) => {
  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">CarCompare India</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex space-x-6">
              <a href="#brands" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Brands
              </a>
              <a href="#compare" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Compare
              </a>
              <a href="#reviews" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Reviews
              </a>
            </nav>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search cars..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search cars..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <a href="#brands" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
              Brands
            </a>
            <a href="#compare" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
              Compare
            </a>
            <a href="#reviews" className="block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium">
              Reviews
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;