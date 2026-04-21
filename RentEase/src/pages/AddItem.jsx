import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
// import api from '../services/api';

const AddItem = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      
      // Real API Call:
      // await api.post('/items', formData);
      
      // Mock network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSubmitting(false);
      alert('Item successfully listed!');
      navigate('/my-items');
    } catch (error) {
      console.error('Failed to add item:', error);
      setIsSubmitting(false);
      alert('Failed to list item. Please try again.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">List an Item</h1>
        <p className="text-gray-600 mt-1">
          Add an item you want to lend to other students. Be descriptive!
        </p>
      </div>
      
      <ItemForm onSubmit={handleSubmit} isLoading={isSubmitting} />
    </div>
  );
};

export default AddItem;
