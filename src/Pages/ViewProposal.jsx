import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ViewProposal = () => {
  const [proposals, setProposals] = useState([]);

  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchProposals = async () => {
    try {
      const res = await axios.get('https://localhost:7155/api/TenderProposal/all');
      setProposals(res.data);
    } catch (err) {
      console.error('Failed to fetch proposals:', err);
    }
  };

  const updateStatus = async (proposalId, newStatus) => {
    try {
      await axios.put(
        `https://localhost:7155/api/TenderProposal/status/${proposalId}`,
        JSON.stringify(newStatus),
        { headers: { 'Content-Type': 'application/json' } }
      );
      fetchProposals();
    } catch (err) {
      console.error(`Failed to update status to ${newStatus}:`, err);
      alert(`❌ Failed to mark as ${newStatus}`);
    }
  };

  const getStatusBadge = (status) => {
    const base = 'px-2 py-1 rounded-full text-xs font-semibold';
    if (status === 'Selected') return `${base} bg-green-100 text-green-700`;
    if (status === 'Rejected') return `${base} bg-red-100 text-red-700`;
    return `${base} bg-yellow-100 text-yellow-700`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white p-6">
      <h1 className="text-3xl font-bold text-blue-700 text-center mb-8">📑 Tender Proposals</h1>

      {proposals.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No proposals available.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {proposals.map((proposal) => (
            <div
              key={proposal.proposalID}
              className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-xl transition"
            >
              <div className="mb-3 text-sm text-gray-600">
                <span className="block"><strong>Proposal ID:</strong> #{proposal.proposalID}</span>
                <span className="block"><strong>Tender:</strong> {proposal.tenderDescription || 'N/A'}</span>
                <span className="block"><strong>User:</strong> {proposal.username || 'N/A'}</span>
              </div>

              <div className="mb-3 text-sm text-gray-700">
                <p><strong>Price:</strong> LKR {proposal.proposedPrice.toFixed(2)}</p>
                <p><strong>Quantity:</strong> {proposal.proposedQuantity}</p>
                <p><strong>Submitted:</strong> {new Date(proposal.submissionDate).toLocaleDateString()}</p>
              </div>

              <div className="mb-4">
                <span className={getStatusBadge(proposal.status)}>
                  {proposal.status}
                </span>
              </div>

              <div className="flex justify-between gap-2">
                <button
                  onClick={() => updateStatus(proposal.proposalID, 'Selected')}
                  disabled={proposal.status === 'Selected'}
                  className={`w-full py-2 rounded-md text-white font-medium transition ${
                    proposal.status === 'Selected'
                      ? 'bg-green-300 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  Select
                </button>
                <button
                  onClick={() => updateStatus(proposal.proposalID, 'Rejected')}
                  disabled={proposal.status === 'Rejected'}
                  className={`w-full py-2 rounded-md text-white font-medium transition ${
                    proposal.status === 'Rejected'
                      ? 'bg-red-300 cursor-not-allowed'
                      : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewProposal;
