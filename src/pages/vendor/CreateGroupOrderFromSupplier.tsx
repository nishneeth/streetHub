import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Product } from '../../store/slices/productSlice'; // Assuming Product type is defined here
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

const CreateGroupOrderFromSupplier: React.FC = () => {
  const { supplierId } = useParams<{ supplierId: string }>();
  const navigate = useNavigate();
  const { token } = useSelector((state: RootState) => state.auth);

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [myQuantity, setMyQuantity] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(`/api/products/supplier/${supplierId}`);
        setProducts(data);
      } catch (err) {
        setError('Failed to fetch products for this supplier.');
      }
      setLoading(false);
    };

    fetchProducts();
  }, [supplierId]);

  const handleProductSelect = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      setIsModalOpen(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!selectedProduct) {
      setSubmitError('Please select a product.');
      return;
    }

    const vendorQuantity = Number(myQuantity);
    if (vendorQuantity <= 0) {
      setSubmitError('Your quantity must be greater than zero.');
      return;
    }

    if (!selectedProduct.groupOrderPrice || !selectedProduct.groupOrderMinQuantity) {
      setSubmitError('This product does not have a group deal available.');
      return;
    }

    if (vendorQuantity > selectedProduct.groupOrderMinQuantity) {
      setSubmitError(`Your quantity cannot exceed the target of ${selectedProduct.groupOrderMinQuantity}.`);
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      };

      await axios.post('/api/group-orders', {
        product: selectedProduct.id,
        // Values are now sourced from the product on the backend, not from form state.
        vendorQuantity: vendorQuantity,
      }, config);
      setIsModalOpen(false);
      setMyQuantity(''); // Reset quantity input
      navigate('/vendor/group-orders');
    } catch (err) {
      setSubmitError('Failed to create group order. Please try again.');
      console.error(err);
    }
  };

  if (loading) return <div>Loading products...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Create Group Order</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {products.map(product => (
          <div key={product.id} className={`bg-white rounded-xl shadow-sm border ${product.groupOrderPrice ? 'border-green-500' : 'border-gray-200'} flex flex-col`}>
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-t-xl" />
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
              <p className="text-gray-700 mt-1">${product.price.toFixed(2)}</p>
              {product.groupOrderPrice && product.groupOrderMinQuantity && (
                <div className="mt-2 text-sm text-green-600 font-semibold bg-green-100 p-2 rounded-md">
                  <p>Group Deal: ${product.groupOrderPrice.toFixed(2)} each</p>
                  <p>for orders of {product.groupOrderMinQuantity} or more</p>
                </div>
              )}
              <p className="text-sm text-gray-600 mt-2 flex-grow">{product.description.substring(0, 100)}...</p>
              <button 
                onClick={() => product.groupOrderPrice && handleProductSelect(product.id)}
                className={`mt-4 w-full text-white py-2 rounded-md transition-colors ${
                  product.groupOrderPrice
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
                disabled={!product.groupOrderPrice}
              >
                {product.groupOrderPrice ? 'Start a Group Deal' : 'No Deal Available'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
          <div className="relative mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
            <form onSubmit={handleSubmit} className="py-3">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Start a Group Order for {selectedProduct.name}</h3>

              {selectedProduct.groupOrderPrice && selectedProduct.groupOrderMinQuantity && (
                <div className="bg-green-50 p-4 rounded-lg mb-4 text-center">
                  <p className="font-semibold text-green-800">Special Group Deal!</p>
                  <p className="text-green-700">Price: ${selectedProduct.groupOrderPrice.toFixed(2)} per unit</p>
                  <p className="text-green-700">Minimum Order: {selectedProduct.groupOrderMinQuantity} units</p>
                </div>
              )}

              <div className="mb-4">
                <label htmlFor="myQuantity" className="block text-sm font-medium text-gray-700 font-bold">Your Contribution Quantity</label>
                <input
                  type="number"
                  id="myQuantity"
                  value={myQuantity}
                  onChange={(e) => setMyQuantity(e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm font-semibold"
                  placeholder="Enter the quantity you want to buy"
                  required
                />
              </div>

              <div className="flex items-center justify-between mt-6">{submitError}</div>

              <div className="items-center gap-4 flex">
                <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors">
                  Confirm Order
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full px-4 py-2 bg-gray-200 text-gray-800 text-base font-medium rounded-md shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateGroupOrderFromSupplier;
