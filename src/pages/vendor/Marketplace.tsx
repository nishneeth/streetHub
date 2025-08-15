import React from 'react';
import { Link } from 'react-router-dom';
import { suppliers } from '../../data/suppliers';
import { MapPin, Star } from 'lucide-react';

const Marketplace: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Marketplace</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {suppliers.map((supplier) => (
          <Link to={`/supplier/${supplier.id}`} key={supplier.id} className="group block bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="relative">
              <img src={supplier.bannerImage} alt={supplier.name} className="w-full h-40 object-cover rounded-t-xl" />
              <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-800 flex items-center">
                <Star className="h-4 w-4 text-yellow-400 fill-current mr-1.5" />
                {supplier.rating}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center space-x-4">
                <img src={supplier.image} alt={supplier.name} className="w-16 h-16 rounded-full object-cover border-4 border-white -mt-12" />
                <div>
                  <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">{supplier.name}</h2>
                  <p className="text-sm text-gray-600 flex items-center mt-1">
                    <MapPin className="h-4 w-4 mr-1.5" />
                    {supplier.location}
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-700 mt-4">{supplier.description.substring(0, 100)}...</p>
              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-600">
                <span>{supplier.products.length} Ingredients</span>
                <span>{supplier.response} response</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
