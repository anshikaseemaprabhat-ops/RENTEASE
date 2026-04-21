import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Mail, Shield, Award, BookOpen, Clock } from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="w-24 h-24 rounded-2xl bg-white p-1 card-shadow">
              <div className="w-full h-full bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-700 font-bold text-3xl">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Edit Profile
            </button>
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user.name || 'User'}</h1>
            <div className="flex items-center gap-2 text-gray-500 mt-1">
              <Mail size={16} />
              <span>{user.email}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats and Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl card-shadow border border-gray-100 flex items-start gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <BookOpen size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">12</div>
            <div className="text-sm font-medium text-gray-500">Items Listed</div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl card-shadow border border-gray-100 flex items-start gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
            <Clock size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">5</div>
            <div className="text-sm font-medium text-gray-500">Items Borrowed</div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl card-shadow border border-gray-100 flex items-start gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <Award size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">4.9/5</div>
            <div className="text-sm font-medium text-gray-500">Trust Score</div>
          </div>
        </div>
      </div>

      {/* Account Details Form (Static representation) */}
      <div className="bg-white rounded-xl card-shadow border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-2">
          <Shield size={20} className="text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900">Account Security</h2>
        </div>
        <div className="p-6">
          <div className="space-y-6 max-w-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Passowrd</label>
              <div className="flex gap-4">
                <input 
                  type="password" 
                  value="********" 
                  disabled
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
                />
                <button className="text-indigo-600 font-medium text-sm whitespace-nowrap hover:text-indigo-800 transition-colors">
                  Change
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
