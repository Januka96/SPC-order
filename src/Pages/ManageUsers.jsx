import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Pencil, Trash2, Save, X } from 'lucide-react';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    username: '',
    role: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('https://localhost:7155/api/UserAccount/all');
      setUsers(res.data);
    } catch (err) {
      console.error('Failed to fetch users', err);
    }
  };

  const handleEditClick = (user) => {
    setEditUserId(user.userID);
    setEditFormData({
      username: user.username,
      role: user.role,
      email: user.email,
      phone: user.phone,
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({ ...editFormData, [name]: value });
  };

  const handleSave = async () => {
    try {
      await axios.put(`https://localhost:7155/api/UserAccount/${editUserId}`, {
        userID: editUserId,
        username: editFormData.username,
        role: editFormData.role,
        email: editFormData.email,
        phone: editFormData.phone,
        password: '',
      });

      setUsers((prev) =>
        prev.map((user) =>
          user.userID === editUserId ? { ...user, ...editFormData } : user
        )
      );
      setEditUserId(null);
    } catch (err) {
      console.error('Update failed', err);
      alert('❌ Update failed');
    }
  };

  const handleCancel = () => {
    setEditUserId(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`https://localhost:7155/api/UserAccount/${id}`);
      setUsers((prev) => prev.filter((u) => u.userID !== id));
    } catch (err) {
      console.error('Delete failed', err);
      alert('❌ Delete failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-6">
      <h1 className="text-3xl font-bold text-indigo-700 mb-8 text-center">👥 Manage Users</h1>

      <div className="space-y-6 max-w-4xl mx-auto">
        {users.length === 0 && (
          <p className="text-center text-gray-500 py-10">No users found.</p>
        )}

        {users.map((user) => (
          <div
            key={user.userID}
            className="bg-white rounded-xl shadow-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-lg transition"
          >
            {editUserId === user.userID ? (
              <>
                <div className="flex flex-col md:flex-row md:gap-4 flex-grow">
                  <input
                    type="text"
                    name="username"
                    value={editFormData.username}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-3 py-2 mb-2 md:mb-0 w-full md:w-48"
                    placeholder="Username"
                  />
                  <input
                    type="text"
                    name="role"
                    value={editFormData.role}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-3 py-2 mb-2 md:mb-0 w-full md:w-32"
                    placeholder="Role"
                  />
                  <input
                    type="email"
                    name="email"
                    value={editFormData.email}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-3 py-2 mb-2 md:mb-0 w-full md:w-64"
                    placeholder="Email"
                  />
                  <input
                    type="text"
                    name="phone"
                    value={editFormData.phone}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full md:w-40"
                    placeholder="Phone"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleSave}
                    className="text-green-600 hover:text-green-800"
                    title="Save"
                  >
                    <Save size={24} />
                  </button>
                  <button
                    onClick={handleCancel}
                    className="text-gray-500 hover:text-gray-800"
                    title="Cancel"
                  >
                    <X size={24} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col md:flex-row md:gap-10 flex-grow">
                  <p className="font-semibold text-indigo-700 w-full md:w-48 truncate">{user.username}</p>
                  <p className="text-gray-600 w-full md:w-32">{user.role}</p>
                  <p className="text-gray-600 w-full md:w-64 truncate">{user.email}</p>
                  <p className="text-gray-600 w-full md:w-40">{user.phone}</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleEditClick(user)}
                    className="text-indigo-600 hover:text-indigo-800"
                    title="Edit"
                  >
                    <Pencil size={24} />
                  </button>
                  <button
                    onClick={() => handleDelete(user.userID)}
                    className="text-red-600 hover:text-red-800"
                    title="Delete"
                  >
                    <Trash2 size={24} />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageUsers;
