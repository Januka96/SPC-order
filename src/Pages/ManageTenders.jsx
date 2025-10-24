import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Pencil, Trash2, Save, X, Plus } from 'lucide-react';

const ManageTenders = () => {
  const [tenders, setTenders] = useState([]);
  const [drugs, setDrugs] = useState([]);
  const [editTenderId, setEditTenderId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [addFormData, setAddFormData] = useState({
    drugID: 0,
    description: '',
    startDate: '',
    endDate: '',
    status: 'Open',
  });

  const [editFormData, setEditFormData] = useState({
    drugID: 0,
    description: '',
    startDate: '',
    endDate: '',
    status: '',
  });

  useEffect(() => {
    fetchTenders();
    fetchDrugs();
  }, []);

  const fetchTenders = async () => {
    try {
      const res = await axios.get('https://localhost:7155/api/Tender/all');
      setTenders(res.data);
    } catch (err) {
      console.error('Failed to fetch tenders', err);
    }
  };

  const fetchDrugs = async () => {
    try {
      const res = await axios.get('https://localhost:7155/api/Drug/ids');
      setDrugs(res.data);
    } catch (err) {
      console.error('Failed to fetch drugs', err);
    }
  };

  const handleEditClick = (tender) => {
    setEditTenderId(tender.tenderID);
    setEditFormData({
      drugID: tender.drugID || 0,
      description: tender.description || '',
      startDate: tender.startDate ? tender.startDate.slice(0, 10) : '',
      endDate: tender.endDate ? tender.endDate.slice(0, 10) : '',
      status: tender.status || 'Open',
    });
  };

  const handleInputChange = (e, isEdit = true) => {
    const { name, value } = e.target;
    const updatedValue = name === 'drugID' ? Number(value) : value;
    if (isEdit) {
      setEditFormData((prev) => ({ ...prev, [name]: updatedValue }));
    } else {
      setAddFormData((prev) => ({ ...prev, [name]: updatedValue }));
    }
  };

  const handleSave = async () => {
    try {
      const startDateISO = new Date(editFormData.startDate).toISOString();
      const endDateISO = new Date(editFormData.endDate).toISOString();

      await axios.put(`https://localhost:7155/api/Tender/${editTenderId}`, {
        tenderID: editTenderId,
        drugID: editFormData.drugID,
        description: editFormData.description,
        startDate: startDateISO,
        endDate: endDateISO,
        status: editFormData.status,
      });

      fetchTenders();
      setEditTenderId(null);
    } catch (err) {
      console.error('Update failed', err);
      alert('❌ Update failed');
    }
  };

  const handleCancel = () => {
    setEditTenderId(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this tender?')) return;
    try {
      await axios.delete(`https://localhost:7155/api/Tender/${id}`);
      setTenders((prev) => prev.filter((t) => t.tenderID !== id));
    } catch (err) {
      console.error('Delete failed', err);
      alert('❌ Delete failed');
    }
  };

  const handleAddTender = async () => {
    try {
      const startDateISO = new Date(addFormData.startDate).toISOString();
      const endDateISO = new Date(addFormData.endDate).toISOString();

      await axios.post('https://localhost:7155/api/Tender/add', {
        tenderID: 0,
        drugID: addFormData.drugID,
        description: addFormData.description,
        startDate: startDateISO,
        endDate: endDateISO,
        status: addFormData.status,
      });

      fetchTenders();
      setShowAddModal(false);
      setAddFormData({
        drugID: 0,
        description: '',
        startDate: '',
        endDate: '',
        status: 'Open',
      });
    } catch (err) {
      console.error('Add failed', err);
      alert('❌ Add failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-800">📄 Manage Tenders</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          Add Tender
        </button>
      </header>

      {/* Add Tender Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              title="Close"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-semibold mb-4">➕ Add New Tender</h2>
            <div className="space-y-4">
              <select
                name="drugID"
                value={addFormData.drugID}
                onChange={(e) => handleInputChange(e, false)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value={0}>-- Select Drug --</option>
                {drugs.map((drug) => (
                  <option key={drug.drugID} value={drug.drugID}>
                    {drug.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                name="description"
                placeholder="Description"
                value={addFormData.description}
                onChange={(e) => handleInputChange(e, false)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
              <div className="flex gap-4">
                <input
                  type="date"
                  name="startDate"
                  value={addFormData.startDate}
                  onChange={(e) => handleInputChange(e, false)}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="date"
                  name="endDate"
                  value={addFormData.endDate}
                  onChange={(e) => handleInputChange(e, false)}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <select
                name="status"
                value={addFormData.status}
                onChange={(e) => handleInputChange(e, false)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
                <option value="Awarded">Awarded</option>
              </select>
              <button
                onClick={handleAddTender}
                className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
              >
                Save Tender
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tender cards grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {tenders.length === 0 && (
          <p className="text-center col-span-full text-gray-500 mt-10">
            No tenders found.
          </p>
        )}

        {tenders.map((tender) => (
          <div
            key={tender.tenderID}
            className="bg-white rounded-lg shadow-md p-5 flex flex-col justify-between"
          >
            {editTenderId === tender.tenderID ? (
              <>
                <select
                  name="drugID"
                  value={editFormData.drugID}
                  onChange={handleInputChange}
                  className="border border-gray-300 rounded-md px-3 py-2 mb-3"
                >
                  <option value={0}>-- Select Drug --</option>
                  {drugs.map((drug) => (
                    <option key={drug.drugID} value={drug.drugID}>
                      {drug.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  name="description"
                  value={editFormData.description}
                  onChange={handleInputChange}
                  className="border border-gray-300 rounded-md px-3 py-2 mb-3"
                  placeholder="Description"
                />
                <input
                  type="date"
                  name="startDate"
                  value={editFormData.startDate}
                  onChange={handleInputChange}
                  className="border border-gray-300 rounded-md px-3 py-2 mb-3"
                />
                <input
                  type="date"
                  name="endDate"
                  value={editFormData.endDate}
                  onChange={handleInputChange}
                  className="border border-gray-300 rounded-md px-3 py-2 mb-3"
                />
                <select
                  name="status"
                  value={editFormData.status}
                  onChange={handleInputChange}
                  className="border border-gray-300 rounded-md px-3 py-2 mb-3"
                >
                  <option value="Open">Open</option>
                  <option value="Closed">Closed</option>
                  <option value="Awarded">Awarded</option>
                </select>

                <div className="flex gap-3 justify-end">
                  <button
                    onClick={handleSave}
                    className="text-green-600 hover:text-green-800 flex items-center gap-1"
                    title="Save"
                  >
                    <Save size={18} /> Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="text-gray-500 hover:text-gray-800 flex items-center gap-1"
                    title="Cancel"
                  >
                    <X size={18} /> Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mb-2 font-semibold text-lg text-blue-700">
                  {tender.drugName || 'N/A'}
                </div>
                <div className="mb-1 text-gray-700">{tender.description}</div>
                <div className="text-sm text-gray-500 mb-1">
                  Start: {new Date(tender.startDate).toLocaleDateString()}
                </div>
                <div className="text-sm text-gray-500 mb-1">
                  End: {new Date(tender.endDate).toLocaleDateString()}
                </div>
                <div className="mb-3 font-medium text-indigo-600">{tender.status}</div>
                <div className="flex justify-end gap-4">
                  <button
                    onClick={() => handleEditClick(tender)}
                    className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    title="Edit"
                  >
                    <Pencil size={18} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(tender.tenderID)}
                    className="text-red-600 hover:text-red-800 flex items-center gap-1"
                    title="Delete"
                  >
                    <Trash2 size={18} /> Delete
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

export default ManageTenders;
