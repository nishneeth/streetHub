import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { AppDispatch, RootState } from '../../store/store';
import { getGroupOrderById, joinGroupOrder } from '../../store/slices/groupOrderSlice';

const GroupOrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedGroupOrder, loading, error } = useSelector((state: RootState) => state.groupOrders);
  const [quantity, setQuantity] = useState(1);
  const [isJoining, setIsJoining] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  const [joinError, setJoinError] = useState('');

  useEffect(() => {
    if (id) {
      dispatch(getGroupOrderById(id));
    }
  }, [dispatch, id]);

  const handleJoin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (id) {
      setIsJoining(true);
      dispatch(joinGroupOrder({ id, quantity })).then(() => {
        setIsJoining(false);
        setHasJoined(true);
        // Optionally, navigate away or show a success message
        navigate('/vendor/group-orders');
      }).catch((err) => {
        setIsJoining(false);
        setJoinError(err.message);
      });
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!selectedGroupOrder) return <p>Group order not found.</p>;

  const { product, supplier, organizer, participants, targetQuantity, currentQuantity, price, groupDiscountPrice, expiresAt } = selectedGroupOrder;

  return (
    <div className="container mx-auto py-8">
      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-md text-gray-600 mt-1">Organized by: {organizer.name}</p>
        </div>
        <div className="p-8 grid md:grid-cols-2 gap-8">
          <div>
            <img src={product.image} alt={product.name} className="rounded-lg w-full h-auto object-cover shadow-lg" />
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Supplier</p>
              <p className="text-lg font-semibold text-gray-900">{supplier.name}</p>
            </div>
            <div className="flex justify-between items-baseline">
              <p className="text-lg text-gray-700">Original Price: <span className="line-through">${price.toFixed(2)}</span></p>
              <p className="text-2xl font-bold text-green-600">Group Price: ${groupDiscountPrice.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Group Target</p>
              <div className="w-full bg-gray-200 rounded-full h-4 mt-1">
                <div className="bg-blue-600 h-4 rounded-full" style={{ width: `${(currentQuantity / targetQuantity) * 100}%` }}></div>
              </div>
              <p className="text-sm text-right mt-1">{currentQuantity} / {targetQuantity} units</p>
            </div>
            <p className="text-sm text-gray-600"><span className="font-semibold">Expires on:</span> {new Date(expiresAt).toLocaleDateString()}</p>
            
            <form onSubmit={handleJoin} className="pt-4 flex items-center space-x-4">
              <input 
                type="number"
                value={quantity}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuantity(Number(e.target.value))}
                min="1"
                required
                className="block w-24 px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <button type="submit" disabled={isJoining || hasJoined} className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50">
                {hasJoined ? 'Already Joined' : (isJoining ? 'Joining...' : 'Join Group Order')}
              </button>
            </form>
            {joinError && <p className="text-red-500 text-sm mt-2">{joinError}</p>}
          </div>
        </div>
        <div className="p-8 border-t border-gray-200">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Participants ({participants.length})</h3>
            <ul className="mt-4 space-y-2">
              {participants.map(p => (
                <li key={p.user._id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                  <span className="font-medium text-gray-800">{p.user.name}</span>
                  <span className="text-gray-600">{p.quantity} units</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupOrderDetail;
