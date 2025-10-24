import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('https://localhost:7155/api/UserAccount/login', {
        email,
        password,
      });

      const { role, userAccountID } = res.data;

      localStorage.setItem('user', JSON.stringify(res.data));
      localStorage.setItem('userAccountID', userAccountID);

      setMessage('Login successful!');

      const pending = JSON.parse(localStorage.getItem('pendingProposal'));

      if (pending) {
        navigate(`/Tenderproposal/${pending.tenderID}`);
      } else {
        if (role === 'Admin') navigate('/Admin');
        else if (role === 'Supplier') navigate('/Tender');
        else if (role === 'Pharmacy') navigate('/Pages/order');
        else if (role === 'Customer') navigate('/customer/home');
        else navigate('/');
      }
    } catch {
      setMessage('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-6">
      <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl p-10">
        <h2 className="text-center text-3xl font-extrabold text-gray-900 mb-8 tracking-wide">
          Welcome Back
        </h2>

        {message && (
          <div
            className={`mb-6 px-4 py-2 rounded-md text-center font-medium ${
              message.includes('Invalid') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-3 shadow-lg transition"
          >
            Log In
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-indigo-600 hover:underline font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
