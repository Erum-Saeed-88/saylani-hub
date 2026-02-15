import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../services/firebase';
import { toast } from 'react-toastify';

const ItemForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('Lost'); // Lost or Found
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description.trim()) return toast.error('Fill all fields');

    setLoading(true);
    try {
      await addDoc(collection(db, 'lost_found_items'), {
        userId: auth.currentUser.uid,
        title,
        description,
        type,
        status: 'Pending',
        createdAt: serverTimestamp(),
      });
      toast.success(`${type} item posted!`);
      setTitle('');
      setDescription('');
      setType('Lost');
    } catch (err) {
      toast.error('Error posting item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0">
      <div className="card-header text-white" style={{ backgroundColor: '#0057a8' }}>
        Report Lost / Found Item
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Type</label>
            <select
              className="form-select"
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
            >
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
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
          {/* Image upload can be added later with Firebase Storage */}
          <button
            type="submit"
            className="btn btn-success"
            style={{ backgroundColor: '#66b032' }}
            disabled={loading}
          >
            {loading ? 'Posting...' : `Post ${type} Item`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ItemForm;