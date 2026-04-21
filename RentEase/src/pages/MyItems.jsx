import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Edit2, Trash2 } from 'lucide-react';
import ItemCard from '../components/ItemCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import StatusTag from '../components/StatusTag';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';



const MyItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchMyItems = async () => {
      if (!user) return;
      try {
        setLoading(true);
        const res = await api.get('/items');
        
        let filtered = res.data;
        if (user && user._id) {
          filtered = res.data.filter(item => item.owner?._id === user._id || item.owner === user._id);
        }
        
        setItems(filtered.map(item => ({...item, id: item._id})));
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch your items.');
        setLoading(false);
      }
    };

    fetchMyItems();
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await api.delete(`/items/${id}`);
        setItems(items.filter(item => item.id !== id));
      } catch (err) {
        alert('Failed to delete item.');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Items</h1>
          <p className="text-gray-600 mt-1">Manage the items you have listed on RentEase.</p>
        </div>
        
        <Link 
          to="/add-item" 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <PlusCircle size={20} />
          List New Item
        </Link>
      </div>

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <div className="py-20 flex justify-center">
          <Loader size={40} />
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map(item => (
            <ItemCard 
              key={item.id} 
              item={item} 
              actionButton={
                <div className="flex gap-2">
                  <button 
                    className="p-1.5 text-gray-500 hover:text-indigo-600 bg-gray-50 hover:bg-indigo-50 rounded transition-colors"
                    title="Edit Item"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    className="p-1.5 text-gray-500 hover:text-red-600 bg-gray-50 hover:bg-red-50 rounded transition-colors"
                    title="Delete Item"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              }
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 mt-8">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <PlusCircle className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No items listed yet</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            You haven't listed any items for others to borrow. Start contributing to the community!
          </p>
          <Link 
            to="/add-item" 
            className="inline-flex text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
          >
            List your first item &rarr;
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyItems;
