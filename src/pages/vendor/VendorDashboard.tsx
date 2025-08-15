import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, 
  ShoppingCart, 
  TrendingUp, 
  MapPin, 
  Filter,
  Star,
  Plus,
  Users,
  Package,
  DollarSign
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import SmartCartPrediction from '../../components/vendor/SmartCartPrediction';
import { suppliers } from '../../data/suppliers';

const VendorDashboard: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const purchaseData = [
    { month: 'Jan', purchases: 2800, savings: 320 },
    { month: 'Feb', purchases: 3200, savings: 450 },
    { month: 'Mar', purchases: 2900, savings: 380 },
    { month: 'Apr', purchases: 3800, savings: 520 },
    { month: 'May', purchases: 4200, savings: 640 },
    { month: 'Jun', purchases: 3900, savings: 590 },
  ];


  const smartCartSuggestions = [
    {
      product: 'Organic Tomatoes',
      supplier: 'Fresh Farms Co-op',
      price: 2.50,
      stock: 'Low (10kg left)',
      lastOrdered: '4 days ago',
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      product: 'Artisan Sourdough',
      supplier: 'Artisan Bakers Guild',
      price: 5.00,
      stock: 'Medium (25 loaves left)',
      lastOrdered: '2 days ago',
      image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      product: 'Fresh Salmon Fillets',
      supplier: 'Coastal Seafoods',
      price: 18.00,
      stock: 'Critical (5kg left)',
      lastOrdered: 'yesterday',
      image: 'https://images.pexels.com/photos/8403006/pexels-photo-8403006.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
  ];

  const stats = [
    {
      title: 'Active Orders',
      value: '23',
      change: '+5',
      changeType: 'increase',
      icon: Package,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Total Spent',
      value: '$18,420',
      change: '+12%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Money Saved',
      value: '$2,350',
      change: '+8.3%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'from-amber-500 to-amber-600'
    },
    {
      title: 'Suppliers',
      value: '12',
      change: '+2',
      changeType: 'increase',
      icon: Users,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}
          </h1>
          <p className="text-gray-600 mt-2">
            Find the freshest ingredients and manage your kitchen's inventory
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 flex items-center ${
                    stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className={`h-4 w-4 mr-1 ${
                      stat.changeType === 'decrease' ? 'rotate-180' : ''
                    }`} />
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Search & Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1 max-w-lg">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for ingredients, suppliers, or cuisines..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-200">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </button>
              <button className="flex items-center px-4 py-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-200">
                <MapPin className="h-5 w-5 mr-2" />
                Location
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Smart Cart & Chart */}
          <div className="lg:col-span-2 space-y-8">
            {/* Smart Cart Suggestions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <ShoppingCart className="h-5 w-5 mr-2 text-blue-600" />
                    Smart Cart Suggestions
                  </h3>
                  <span className="text-sm text-blue-600 font-medium">Based on your ordering patterns</span>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {smartCartSuggestions.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={item.image} 
                          alt={item.product}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900">{item.product}</h4>
                          <p className="text-sm text-gray-600">{item.supplier}</p>
                          <p className="text-xs text-gray-500">Last ordered: {item.lastOrdered}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">${item.price}</p>
                        <p className={`text-xs ${
                          item.stock.includes('Critical') ? 'text-red-600' :
                          item.stock.includes('Low') ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {item.stock}
                        </p>
                        <button className="mt-1 text-xs text-blue-600 hover:text-blue-800 font-medium">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-between items-center">
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    View All Suggestions
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Purchase Analytics */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Purchase Analytics</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={purchaseData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb', 
                      borderRadius: '8px' 
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="purchases" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    name="Purchases ($)"
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 5 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="savings" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    name="Savings ($)"
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Smart Cart Prediction */}
            <SmartCartPrediction />
          </div>

          {/* Right Column - Top Suppliers */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Top Suppliers</h3>
              <p className="text-sm text-gray-600 mt-1">Top-rated food suppliers in your network</p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {suppliers.map((supplier) => (
                  <Link to={`/supplier/${supplier.id}`} key={supplier.id} className="group block">
                    <div className="flex items-start space-x-4 p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 cursor-pointer">
                      <img 
                        src={supplier.image} 
                        alt={supplier.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                          {supplier.name}
                        </h4>
                        <p className="text-sm text-gray-600 flex items-center mt-1">
                          <MapPin className="h-4 w-4 mr-1" />
                          {supplier.location}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm font-medium ml-1">{supplier.rating}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>{supplier.products.length} ingredients</span>
                            <span>{supplier.response} response</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-6">
                <button className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-all duration-200 flex items-center justify-center">
                  <Plus className="h-5 w-5 mr-2" />
                  Discover More Suppliers
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;