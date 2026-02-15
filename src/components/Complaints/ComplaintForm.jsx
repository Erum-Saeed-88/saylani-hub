import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../services/firebase';
import { toast } from 'react-toastify';

const categories = ['Internet', 'Electricity', 'Water', 'Maintenance', 'Other'];

const ComplaintForm = () => {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category || !description.trim()) return toast.error('Fill all fields');

    setLoading(true);
    try {
      await addDoc(collection(db, 'complaints'), {
        userId: auth.currentUser.uid,
        category,
        description,
        status: 'Submitted',
        createdAt: serverTimestamp(),
      });
      toast.success('Complaint submitted!');
      setCategory('');
      setDescription('');
    } catch (err) {
      toast.error('Error submitting complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0">
      <div className="card-header text-white" style={{ backgroundColor: '#0057a8' }}>
        Submit New Complaint
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-success"
            style={{ backgroundColor: '#66b032' }}
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;