import { useState, useEffect } from 'react';
import Loader from '../components/Loader';
import StatusTag from '../components/StatusTag';
import { User, Calendar, CheckCircle, XCircle } from 'lucide-react';

// Mock Data
const MOCK_INCOMING = [
  {
    id: 1,
    itemTitle: 'Advanced Engineering Mathematics',
    requestedBy: 'Alice Smith',
    date: '2023-11-01',
    status: 'Pending'
  },
  {
    id: 2,
    itemTitle: 'Sony WH-1000XM4 Headphones',
    requestedBy: 'Charlie Brown',
    date: '2023-10-15',
    status: 'Approved' // which means currently borrowed
  }
];

const MOCK_OUTGOING = [
  {
    id: 101,
    itemTitle: 'Arduino Uno Starter Kit',
    owner: 'Charlie Brown',
    date: '2023-10-20',
    status: 'Approved'
  },
  {
    id: 102,
    itemTitle: 'Scientific Calculator fx-991EX',
    owner: 'Bob Jones',
    date: '2023-11-02',
    status: 'Pending'
  }
];

const Requests = () => {
  const [activeTab, setActiveTab] = useState('incoming');
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock fetching requests
    setTimeout(() => {
      setIncoming(MOCK_INCOMING);
      setOutgoing(MOCK_OUTGOING);
      setLoading(false);
    }, 600);
  }, []);

  const handleAction = (id, action) => {
    // approve or reject logic
    setIncoming(prev => 
      prev.map(req => 
        req.id === id ? { ...req, status: action === 'approve' ? 'Approved' : 'Rejected' } : req
      )
    );
  };

  const handleReturn = (id) => {
    setIncoming(prev => 
      prev.map(req => 
        req.id === id ? { ...req, status: 'Returned' } : req
      )
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Borrow Requests</h1>
        <p className="text-gray-600 mt-1">Manage items you want to borrow and items others requested from you.</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('incoming')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'incoming'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Incoming Requests
            <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2.5 rounded-full text-xs">
              {incoming.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('outgoing')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'outgoing'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            My Borrowed Items
            <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2.5 rounded-full text-xs">
              {outgoing.length}
            </span>
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl card-shadow border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-20 flex justify-center"><Loader size={40} /></div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {(activeTab === 'incoming' ? incoming : outgoing).length === 0 ? (
              <li className="p-8 text-center text-gray-500">No requests found.</li>
            ) : (
              (activeTab === 'incoming' ? incoming : outgoing).map((req, idx) => (
                <li key={idx} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <h4 className="text-lg font-semibold text-gray-900">{req.itemTitle}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1.5">
                          <User size={16} />
                          {activeTab === 'incoming' ? `Requested by ${req.requestedBy}` : `Owned by ${req.owner}`}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar size={16} />
                          {new Date(req.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:items-end gap-3 sm:w-48">
                      <StatusTag status={req.status} />
                      
                      {activeTab === 'incoming' && req.status === 'Pending' && (
                        <div className="flex gap-2 w-full mt-2">
                          <button 
                            onClick={() => handleAction(req.id, 'approve')}
                            className="flex-1 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 py-1.5 px-3 rounded text-sm font-medium transition-colors flex justify-center items-center gap-1"
                          >
                            <CheckCircle size={16} /> Approve
                          </button>
                          <button 
                            onClick={() => handleAction(req.id, 'reject')}
                            className="flex-1 bg-red-50 text-red-700 hover:bg-red-100 py-1.5 px-3 rounded text-sm font-medium transition-colors flex justify-center items-center gap-1"
                          >
                            <XCircle size={16} /> Reject
                          </button>
                        </div>
                      )}
                      
                      {activeTab === 'incoming' && req.status === 'Approved' && (
                        <button 
                          onClick={() => handleReturn(req.id)}
                          className="w-full bg-green-50 text-green-700 hover:bg-green-100 py-1.5 px-3 rounded text-sm font-medium transition-colors mt-2"
                        >
                          Mark as Returned
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Requests;
