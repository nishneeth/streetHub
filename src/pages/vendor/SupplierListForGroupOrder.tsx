import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

interface Supplier {
  _id: string;
  name: string;
  email: string;
  profilePicture?: string;
}

const SupplierListForGroupOrder: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const { data } = await axios.get('/api/suppliers');
        setSuppliers(data);
      } catch (err) {
        setError('Failed to fetch suppliers.');
        console.error(err);
      }
      setLoading(false);
    };

    fetchSuppliers();
  }, []);

  if (loading) return <div>Loading suppliers...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Select a Supplier to Start a Group Order</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {suppliers.map((supplier: Supplier) => (
          <div key={supplier._id} className="bg-white rounded-lg shadow-md p-6">
            <img 
              src={supplier.profilePicture || '/placeholder.jpg'}
              alt={supplier.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h2 className="text-xl font-semibold text-center">{supplier.name}</h2>
            <p className="text-gray-600 text-center mb-4">{supplier.email}</p>
            <p className="text-sm text-green-600 text-center mb-4 font-semibold">Offers great discounts for huge orders!</p>
            <Link to={`/vendor/group-order/create/${supplier._id}`}>
              <button className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors">
                View Products & Create Order
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SupplierListForGroupOrder;
