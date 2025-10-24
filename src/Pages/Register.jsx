import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    Username: '',
    Password: '',
    Role: '',
    Email: '',
    Phone: ''
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        'https://localhost:7155/api/UserAccount/register',
        formData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      setMessage(res.data.message || 'Registered successfully.');
      setTimeout(() => navigate('/Login'), 2000);
    } catch (err) {
      const errMsg = err.response?.data || 'Registration failed';
      setMessage(typeof errMsg === 'string' ? errMsg : errMsg.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-50 to-white px-6 py-12">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-10">
        <h2 className="text-3xl font-extrabold text-center text-indigo-700 mb-8">
          Create Your Account
        </h2>

        {message && (
          <div
            className={`mb-6 text-center px-4 py-2 rounded-md font-medium ${
              message.toLowerCase().includes('success')
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <label className="block mb-2 font-semibold text-gray-700" htmlFor="Username">
              Username
            </label>
            <input
              id="Username"
              name="Username"
              value={formData.Username}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter your username"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700" htmlFor="Email">
              Email
            </label>
            <input
              id="Email"
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700" htmlFor="Phone">
              Phone
            </label>
            <input
              id="Phone"
              name="Phone"
              value={formData.Phone}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="+94 77 123 4567"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700" htmlFor="Password">
              Password
            </label>
            <input
              id="Password"
              type="password"
              name="Password"
              value={formData.Password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700" htmlFor="Role">
              Role
            </label>
            <select
              id="Role"
              name="Role"
              value={formData.Role}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="" disabled>
                Select Role
              </option>
              <option value="Supplier">Supplier</option>
              <option value="Pharmacy">Pharmacy</option>
              <option value="Customer">Customer</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold rounded-lg shadow-lg transition duration-300"
          >
            Register
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 text-sm">
          Already have an account?{' '}
          <a href="/Login" className="text-indigo-600 hover:underline font-medium">
            Login here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
