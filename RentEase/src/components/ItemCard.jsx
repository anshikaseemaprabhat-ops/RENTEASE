import { Link } from 'react-router-dom';
import StatusTag from './StatusTag';
import { Package } from 'lucide-react';

const ItemCard = ({ item, actionButton }) => {
  return (
    <div className="bg-white rounded-xl card-shadow card-hover overflow-hidden flex flex-col h-full border border-gray-100">
      {/* Image Container */}
      <div className="relative h-48 bg-gray-100 flex-shrink-0">
        {item.image ? (
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
            <Package size={48} />
            <span className="text-sm mt-2">No image available</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <StatusTag status={item.status} />
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-1" title={item.title}>
            {item.title}
          </h3>
        </div>
        
        <p className="text-sm text-indigo-600 font-medium mb-3">{item.category}</p>
        
        <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-grow" title={item.description}>
          {item.description}
        </p>

        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
              {item.ownerName ? item.ownerName.charAt(0).toUpperCase() : 'U'}
            </div>
            <span className="text-xs text-gray-500 font-medium truncate max-w-[100px]">
              {item.ownerName || 'User'}
            </span>
          </div>
          
          {actionButton}
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
