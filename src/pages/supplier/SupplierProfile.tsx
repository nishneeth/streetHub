import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { Product } from '../../data/suppliers';
import { motion } from 'framer-motion';
import { suppliers } from '../../data/suppliers';
import { Star, MapPin, ArrowLeft, Tag } from 'lucide-react';

const SupplierProfile: React.FC = () => {
  const dispatch = useDispatch();
    const { id } = useParams<{ id: string }>();
  const supplier = suppliers.find((s) => s.id === id);

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
  };

  if (!supplier) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Supplier Not Found</h2>
        <p className="text-gray-600 mb-8">We couldn't find the supplier you're looking for.</p>
        <Link 
          to="/vendor"
          className="flex items-center bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-all duration-200"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner Image */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 0.8 }}
        className="h-64 md:h-80 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${supplier.bannerImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Header Section */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ delay: 0.2, duration: 0.6 }}
          className="-mt-24 md:-mt-32 p-6 bg-white rounded-xl shadow-lg border border-gray-200 flex flex-col md:flex-row items-center md:space-x-8"
        >
          <img 
            src={supplier.image} 
            alt={supplier.name}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-md"
          />
          <div className="mt-4 md:mt-0 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{supplier.name}</h1>
            <div className="flex items-center justify-center md:justify-start space-x-4 mt-2 text-gray-600">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                <span className="font-medium">{supplier.rating}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-1" />
                <span>{supplier.location}</span>
              </div>
            </div>
            <p className="mt-3 text-gray-700 max-w-2xl">{supplier.description}</p>
          </div>
        </motion.div>

        {/* Back to Dashboard Link */}
        <div className="mt-8">
          <Link to="/vendor" className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to All Suppliers
          </Link>
        </div>

        {/* Products Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {supplier.products.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
                <img src={product.image} alt={product.name} className="h-48 w-full object-cover" />
                <div className="p-4 flex-grow">
                  <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">{product.name}</h4>
                  <p className="text-sm text-gray-500 flex items-center mt-1">
                    <Tag className="h-4 w-4 mr-1.5" />
                    {product.category}
                  </p>
                </div>
                <div className="px-4 pb-4 flex justify-between items-center mt-auto">
                  <p className="text-lg font-bold text-indigo-600">
                    ${product.price.toFixed(2)}
                    <span className="text-sm font-normal text-gray-500"> / {product.unit}</span>
                  </p>
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="bg-blue-100 text-blue-700 font-semibold px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors duration-200 text-sm"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SupplierProfile;
