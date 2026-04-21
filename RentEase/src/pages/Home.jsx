import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import ItemCard from '../components/ItemCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
// import api from '../services/api';

// Mock data for initial frontend build
const MOCK_ITEMS = [
  {
    id: 1,
    title: 'Fundamentals of Physics 10th Ed',
    description: 'Good condition textbook used for Physics 101. Available for the entire semester.',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    ownerName: 'Alice Smith',
    ownerId: 2
  },
  {
    id: 2,
    title: 'Scientific Calculator fx-991EX',
    description: 'Casio ClassWiz calculator, perfect for engineering exams.',
    category: 'Electronics',
    status: 'Available',
    ownerName: 'Bob Jones',
    ownerId: 3
  },
  {
    id: 3,
    title: 'Arduino Uno Starter Kit',
    description: 'Complete kit with various sensors, LEDs, and jumper wires. Missing one small breadboard.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1555661530-68c8e98db4e6?auto=format&fit=crop&q=80&w=600',
    status: 'Borrowed',
    ownerName: 'Charlie Brown',
    ownerId: 4
  },
  {
    id: 4,
    title: 'Winter Jacket (Mens Medium)',
    description: 'Very warm North Face jacket. Needed it for a ski trip, not using it now.',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    ownerName: 'Diana Prince',
    ownerId: 5
  }
];

const CATEGORIES = ['All', 'Books', 'Electronics', 'Tools', 'Sports', 'Clothing', 'Other'];

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        // Real API call:
        // const res = await api.get('/items');
        // setItems(res.data);
        
        // Mocking network delay
        setTimeout(() => {
          setItems(MOCK_ITEMS);
          setLoading(false);
        }, 800);
      } catch (err) {
        setError('Failed to fetch items. Please try again later.');
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const handleRequestBorrow = (itemId) => {
    // Implement request logic here
    console.log(`Requested item ${itemId}`);
    alert('Borrow request sent!');
  };

  // Filter items based on search and category
  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Header & Search/Filter */}
      <div className="bg-white p-6 rounded-2xl card-shadow border border-gray-100 mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Discover Items to Borrow</h1>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="Search for books, electronics, clothing..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="relative md:w-64 flex-shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-gray-400" />
            </div>
            <select
              className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl leading-5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors appearance-none"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {CATEGORIES.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div>
        {error && <ErrorMessage message={error} className="mb-6" />}
        
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <Loader size={40} />
            <p className="mt-4 text-gray-500 font-medium">Finding available items...</p>
          </div>
        ) : filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <ItemCard 
                key={item.id} 
                item={item} 
                actionButton={
                  <button
                    onClick={() => handleRequestBorrow(item.id)}
                    disabled={item.status !== 'Available'}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      item.status === 'Available' 
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Request
                  </button>
                }
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No items found</h3>
            <p className="text-gray-500">
              We couldn't find any items matching your search criteria.
            </p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              className="mt-4 text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
