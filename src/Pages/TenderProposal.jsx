import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { BadgeCheck } from 'lucide-react';

const TenderProposal = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tender, setTender] = useState(null);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [proposedPrice, setProposedPrice] = useState('');
  const [proposedQuantity, setProposedQuantity] = useState('');
  const [status, setStatus] = useState('Submitted');

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchTender();
    if (user && user.userAccountID) {
      const pending = JSON.parse(localStorage.getItem('pendingProposal'));
      if (pending && parseInt(pending.tenderID) === parseInt(id)) {
        setProposedPrice(pending.proposedPrice);
        setProposedQuantity(pending.proposedQuantity);
        setStatus(pending.status || 'Submitted');
      }
    }
  }, [id]);

  const fetchTender = async () => {
    try {
      const res = await axios.get(`https://localhost:7155/api/Tender/${id}`);
      setTender(res.data);
    } catch (err) {
      console.error('Error fetching tender:', err);
      setError('❌ Failed to fetch tender details.');
    }
  };

  const handleSubmitProposal = async () => {
    if (!proposedPrice || !proposedQuantity) {
      setError('⚠️ Please enter both price and quantity.');
      return;
    }

    if (parseFloat(proposedPrice) <= 0 || parseInt(proposedQuantity) <= 0) {
      setError('⚠️ Price and quantity must be greater than 0.');
      return;
    }

    let accountId = 11;
    if (user && user.userAccountID) accountId = parseInt(user.userAccountID);

    const proposal = {
      tenderID: parseInt(tender.tenderID),
      userAccountID: accountId,
      proposedPrice: parseFloat(proposedPrice),
      proposedQuantity: parseInt(proposedQuantity),
      submissionDate: new Date().toISOString(),
      status: status || 'Submitted',
    };

    try {
      const res = await axios.post('https://localhost:7155/api/TenderProposal/add', proposal);
      setSubmitted(true);
      setError('');
      localStorage.removeItem('pendingProposal');
      setTimeout(() => navigate('/tenders'), 3000);
    } catch (err) {
      console.error('Submit error:', err);
      if (err.response?.status === 409) {
        setError('⚠️ You already submitted a proposal for this tender.');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('❌ Failed to submit proposal.');
      }
    }
  };

  if (error && !tender) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-600 font-semibold">
        {error}
      </div>
    );
  }

  if (!tender) {
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-600">
        Loading tender details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex items-center justify-center">
      <div className="bg-white shadow-xl border border-gray-200 rounded-xl p-8 max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">📄 Submit Tender Proposal</h1>

        <div className="space-y-2 mb-6 text-gray-700 text-sm border-b pb-4">
          <p><span className="font-medium">Tender ID:</span> #{tender.tenderID}</p>
          <p><span className="font-medium">Drug Name:</span> {tender.drugName}</p>
          <p><span className="font-medium">Description:</span> {tender.description}</p>
          <p><span className="font-medium">Status:</span> <span className="text-blue-700 font-semibold">{tender.status}</span></p>
          <p><span className="font-medium">Start Date:</span> {new Date(tender.startDate).toLocaleDateString()}</p>
          <p><span className="font-medium">End Date:</span> {new Date(tender.endDate).toLocaleDateString()}</p>
        </div>

        {error && (
          <div className="text-red-600 text-sm mb-4 text-center">{error}</div>
        )}

        {!submitted ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Proposed Price (Rs.)</label>
              <input
                type="number"
                min="1"
                value={proposedPrice}
                onChange={(e) => setProposedPrice(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Proposed Quantity</label>
              <input
                type="number"
                min="1"
                value={proposedQuantity}
                onChange={(e) => setProposedQuantity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-200"
              />
            </div>

            <button
              onClick={handleSubmitProposal}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition font-semibold"
            >
              Submit Proposal
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center mt-6 text-green-600 font-medium text-center space-y-2">
            <BadgeCheck className="w-8 h-8" />
            <span>✅ Proposal submitted successfully!</span>
            <span className="text-sm text-gray-500">Redirecting to tenders...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TenderProposal;
