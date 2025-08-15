import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { AppDispatch, RootState } from '../../store/store';
import { getNearbyGroupOrders } from '../../store/slices/groupOrderSlice';

const GroupOrderList: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { nearbyGroupOrders, loading, error } = useSelector((state: RootState) => state.groupOrders);

  // Hardcoded location for now, will be replaced with user's location
  const userLocation = {
    latitude: 37.7749,
    longitude: -122.4194,
    radius: 50000, // 50km
  };

  useEffect(() => {
    dispatch(getNearbyGroupOrders(userLocation));
  }, [dispatch]);

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Nearby Group Orders</h1>
                <Link to="/vendor/group-orders/new" className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
          Create Group Order
        </Link>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {nearbyGroupOrders.map((order) => (
          <div key={order._id} className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden flex flex-col">
            <img src={order.product.image} alt={order.product.name} className="w-full h-48 object-cover" />
            <div className="p-6 flex-grow flex flex-col">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{order.product.name}</h2>
              <p className="text-sm text-gray-600 mb-4">Supplier: {order.supplier.name}</p>
              
              <div className="flex justify-between items-baseline mb-2">
                  <p className="text-md text-gray-700">Original: <span className="line-through">${order.price.toFixed(2)}</span></p>
                  <p className="text-xl font-bold text-green-600">${order.groupDiscountPrice.toFixed(2)}</p>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2.5 my-2">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${(order.currentQuantity / order.targetQuantity) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm text-right text-gray-600">{order.currentQuantity} / {order.targetQuantity} units</p>
              
              <div className="mt-auto pt-4">
                  <Link to={`/vendor/group-orders/${order._id}`} className="block w-full text-center bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                      View Details
                  </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupOrderList;
