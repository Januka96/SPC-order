import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CalendarCheck, PackageSearch } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const borderColors = [
  'border-pink-400',
  'border-yellow-400',
  'border-green-400',
  'border-indigo-400',
  'border-rose-400',
  'border-purple-400',
];

const Tender = () => {
  const [tenders, setTenders] = useState([]);
  const [colorIndices, setColorIndices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTenders = async () => {
      try {
        const res = await axios.get('https://localhost:7155/api/Tender/all');
        setTenders(res.data);
        setColorIndices(new Array(res.data.length).fill(0));
      } catch (err) {
        console.error('Failed to fetch tenders:', err);
      }
    };
    fetchTenders();
  }, []);

  useEffect(() => {
    if (tenders.length === 0) return;

    const interval = setInterval(() => {
      setColorIndices((prev) => prev.map((i) => (i + 1) % borderColors.length));
    }, 5000);

    return () => clearInterval(interval);
  }, [tenders]);

  const handleProposal = (tenderId) => {
    navigate(`/Tenderproposal/${tenderId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          className="text-4xl font-extrabold text-gray-900 mb-8 text-center"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Active Tenders
        </motion.h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore the latest tenders open for proposals with details and deadlines.
        </p>

        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {tenders.map((tender, index) => {
            const borderColor = borderColors[colorIndices[index] ?? 0];
            return (
              <motion.div
                key={tender.tenderID}
                className={`bg-white rounded-lg border-l-8 ${borderColor} shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition-shadow cursor-pointer`}
                whileHover={{ scale: 1.04 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-gray-700">
                    <PackageSearch size={24} />
                    <span className={`px-3 py-1 rounded-full font-semibold text-sm ${
                      tender.status === 'Open' ? 'bg-green-100 text-green-700' :
                      tender.status === 'Closed' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {tender.status}
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold text-gray-900 mb-1 truncate">{tender.drugName}</h2>
                  <p className="text-sm text-gray-600 italic mb-4 line-clamp-3">{tender.description}</p>

                  <div className="space-y-1 text-gray-700 text-sm">
                    <div className="flex items-center gap-2">
                      <CalendarCheck size={18} />
                      <span>
                        <strong>Start:</strong> {new Date(tender.startDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarCheck size={18} />
                      <span>
                        <strong>End:</strong> {new Date(tender.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleProposal(tender.tenderID)}
                  className="mt-6 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold transition duration-300"
                >
                  Submit Proposal
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        {tenders.length === 0 && (
          <motion.p
            className="mt-12 text-center text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            No tenders available at this time.
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default Tender;
