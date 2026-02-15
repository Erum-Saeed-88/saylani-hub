/*import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success('Account created! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: '500px' }}>
      <div className="card shadow border-0">
        <div className="card-body p-4">
          <h3 className="text-center mb-4" style={{ color: '#0057a8' }}>
            Saylani Mass IT Hub
          </h3>
          <h4 className="text-center mb-4">Sign Up</h4>
          <form onSubmit={handleSignup}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-success w-100"
              style={{ backgroundColor: '#66b032', borderColor: '#66b032' }}
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Sign Up'}
            </button>
          </form>
          <p className="text-center mt-3">
            Already have an account? <Link to="/login" style={{ color: '#0057a8' }}>Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;*/

import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Button, Label, TextInput, Card } from 'flowbite-react';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success('Account created! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <Card className="p-6 sm:p-8 shadow-lg">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-saylani-blue">
              Saylani Mass IT Hub
            </h3>
            <h4 className="text-xl font-medium text-gray-700 mt-2">
              Sign Up
            </h4>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            <div>
              <Label htmlFor="email" value="Email" className="mb-2 block" />
              <TextInput
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                sizing="md"
                className="focus:border-saylani-blue focus:ring-saylani-blue"
              />
            </div>

            <div>
              <Label htmlFor="password" value="Password" className="mb-2 block" />
              <TextInput
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                sizing="md"
                className="focus:border-saylani-blue focus:ring-saylani-blue"
              />
            </div>

            <Button
              type="submit"
              fullSized
              disabled={loading}
              className="bg-saylani-green hover:bg-green-700 focus:ring-saylani-green"
            >
              {loading ? 'Creating...' : 'Sign Up'}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-saylani-blue hover:underline"
            >
              Login
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Signup;