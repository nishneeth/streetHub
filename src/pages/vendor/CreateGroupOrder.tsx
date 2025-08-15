import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AppDispatch, RootState } from '../../store/store';
import { createGroupOrder } from '../../store/slices/groupOrderSlice';
import { setProducts, Product } from '../../store/slices/productSlice';
import axios from 'axios';

const CreateGroupOrder: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();
  const { products } = useSelector((state: RootState) => state.products);
  const { loading, error } = useSelector((state: RootState) => state.groupOrders);

  const [productId, setProductId] = useState('');
  const [targetQuantity, setTargetQuantity] = useState(10);
  const [groupDiscountPrice, setGroupDiscountPrice] = useState(0);
  const [expiresAt, setExpiresAt] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products');
        dispatch(setProducts(data.products));
      } catch (err) {
        console.error('Failed to fetch products:', err);
      }
    };
    fetchProducts();
  }, [dispatch]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!productId) {
      // Handle error: product not selected
      return;
    }
    const selectedProduct = products.find((p) => p.id === productId);
    if (!selectedProduct) return;

    const orderData = {
      product: productId,
      targetQuantity,
      groupDiscountPrice,
      expiresAt,
    };
    dispatch(createGroupOrder(orderData)).then((result) => {
      if (createGroupOrder.fulfilled.match(result)) {
        navigate('/vendor/group-orders');
      }
    });
  };

  return (
        <div className="container mx-auto py-8 flex justify-center">
      <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <h1 className="text-2xl font-bold mb-6">Create a New Group Order</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="product" className="block text-sm font-medium text-gray-700">Product</label>
            <select
              id="product"
              value={productId}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setProductId(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              <option value="" disabled>Select a product</option>
              {products.map((product: Product) => (
                <option key={product.id} value={product.id}>
                  {product.name} - ({product.user?.name})
                </option>
              ))}
            </select>
            {products.find((p) => p.id === productId) && (
              <div className="mt-2 text-sm text-gray-500">
                Original Price: ${products.find((p) => p.id === productId)?.price}
              </div>
            )}
          </div>
          <div>
            <label htmlFor="groupDiscountPrice" className="block text-sm font-medium text-gray-700">Group Discount Price ($)</label>
            <input
              id="groupDiscountPrice"
              type="number"
              value={groupDiscountPrice}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGroupDiscountPrice(Number(e.target.value))}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="targetQuantity" className="block text-sm font-medium text-gray-700">Target Quantity (units)</label>
            <input
              id="targetQuantity"
              type="number"
              value={targetQuantity}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTargetQuantity(Number(e.target.value))}
              min="2"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="expiresAt" className="block text-sm font-medium text-gray-700">Expiration Date</label>
            <input
              id="expiresAt"
              type="date"
              value={expiresAt}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExpiresAt(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <button type="submit" disabled={loading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50">
            {loading ? 'Creating...' : 'Create Group Order'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateGroupOrder;
