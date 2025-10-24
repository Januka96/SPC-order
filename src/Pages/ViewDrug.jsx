import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ViewDrug = () => {
  const [drugs, setDrugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) return navigate('/Login');
    fetchAllDrugs();
  }, [navigate]);

  const fetchAllDrugs = async () => {
    try {
      const res = await axios.get('https://localhost:7155/api/Drug/all');
      setDrugs(res.data);
    } catch (error) {
      console.error('Error fetching drugs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = async (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (!keyword) return fetchAllDrugs();

    try {
      setLoading(true);
      const res = await axios.get(`https://localhost:7155/api/Drug/search?query=${keyword}`);
      setDrugs(res.data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOrder = (drugId) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'Pharmacy') {
      alert('🔒 Only Pharmacy users can place orders.');
      return navigate('/Login');
    }
    navigate(`/Order/${drugId}`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-gray-600 text-lg">Loading drug data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 to-white p-6">
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-10">💊 Drug Catalog</h1>

      <div className="mb-10 max-w-lg mx-auto">
        <input
          type="text"
          placeholder="🔍 Search drug name, generic, dosage..."
          value={search}
          onChange={handleSearchChange}
          className="w-full px-5 py-3 rounded-full border border-blue-200 shadow focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
        />
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {drugs.length > 0 ? (
          drugs.map((drug) => (
            <div
              key={drug.drugID}
              className="backdrop-blur-lg bg-white/80 border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition p-5 flex flex-col"
            >
              {drug.imageUrl ? (
                <img
                  src={drug.imageUrl}
                  alt={drug.name}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
              ) : (
                <div className="w-full h-40 bg-gray-100 rounded-md flex items-center justify-center text-gray-500 mb-4">
                  No Image
                </div>
              )}

              <h2 className="text-lg font-semibold text-gray-800 mb-1">{drug.name}</h2>
              <p className="text-sm text-gray-600 italic mb-2">
                {drug.genericName} | {drug.dosageForm} | {drug.strength}
              </p>

              <div className="text-sm text-gray-700 mb-1">
                <strong>Manufacturer:</strong> {drug.manufacturerName}
              </div>

              <div className="text-sm text-blue-700 font-semibold mb-2">
                Rs. {Number(drug.pricePerUnit).toFixed(2)}
              </div>

              <p className="text-xs text-gray-500 mb-4">
                {drug.description?.length > 90
                  ? drug.description.slice(0, 90) + '...'
                  : drug.description}
              </p>

              <button
                onClick={() => handleOrder(drug.drugID)}
                className="mt-auto w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
              >
                Order Now
              </button>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No drugs found for “{search}”
          </p>
        )}
      </div>
    </div>
  );
};

export default ViewDrug;
