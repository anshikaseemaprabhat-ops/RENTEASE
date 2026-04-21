import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User, Package, PlusCircle, Inbox, Menu } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
                R
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">RentEase</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="hidden md:flex space-x-6">
                  <Link to="/" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                    Home
                  </Link>
                  <Link to="/add-item" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors flex items-center gap-1">
                    <PlusCircle size={18} /> Add Item
                  </Link>
                  <Link to="/my-items" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors flex items-center gap-1">
                    <Package size={18} /> My Items
                  </Link>
                  <Link to="/requests" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors flex items-center gap-1">
                    <Inbox size={18} /> Requests
                  </Link>
                </div>
                
                <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
                  <Link to="/profile" className="text-gray-600 hover:text-indigo-600 transition-colors">
                    <User size={22} />
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-600 transition-colors"
                    title="Logout"
                  >
                    <LogOut size={22} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium px-3 py-2">
                  Login
                </Link>
                <Link to="/signup" className="bg-indigo-600 text-white hover:bg-indigo-700 font-medium px-4 py-2 rounded-lg transition-colors">
                  Sign up
                </Link>
              </div>
            )}
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center ml-2">
              <button className="text-gray-600 hover:text-gray-900 focus:outline-none">
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
