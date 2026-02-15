// src/components/Volunteer/VolunteerForm.jsx
import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../services/firebase';
import { toast } from 'react-toastify';

const VolunteerForm = () => {
  const [eventName, setEventName] = useState('');
  const [availability, setAvailability] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!eventName.trim() || !availability.trim()) {
      return toast.error('Please fill all fields');
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'volunteers'), {
        userId: auth.currentUser.uid,
        eventName,
        availability,
        status: 'Registered',
        createdAt: serverTimestamp(),
        name: auth.currentUser.email.split('@')[0], // simple fallback name
      });
      toast.success('Volunteer registration successful!');
      setEventName('');
      setAvailability('');
    } catch (err) {
      console.error(err);
      toast.error('Failed to register as volunteer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0">
      <div className="card-header text-white" style={{ backgroundColor: '#0057a8' }}>
        Register as Volunteer
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Event Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Blood Donation Camp, Tech Workshop"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Availability</label>
            <select
              className="form-select"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              required
            >
              <option value="">Select Availability</option>
              <option value="Full Day">Full Day</option>
              <option value="Morning">Morning (9 AM - 2 PM)</option>
              <option value="Afternoon">Afternoon (2 PM - 7 PM)</option>
              <option value="Evening">Evening (after 7 PM)</option>
              <option value="Weekend Only">Weekend Only</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
            style={{ backgroundColor: '#66b032', borderColor: '#66b032' }}
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register Now'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VolunteerForm;