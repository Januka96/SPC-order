import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { FileText, Users, Inbox, Plus, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const COLORS = ['#3B82F6', '#10B981', '#A855F7'];

const Admin = () => {
  const [totalTenders, setTotalTenders] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalProposals, setTotalProposals] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [showOptions, setShowOptions] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchCounts();
  }, []);

  const fetchCounts = async () => {
    try {
      const [tenderRes, userRes, proposalRes] = await Promise.all([
        axios.get('https://localhost:7155/api/Tender/count'),
        axios.get('https://localhost:7155/api/UserAccount/count'),
        axios.get('https://localhost:7155/api/TenderProposal/count'),
      ]);

      const tenders = tenderRes.data.count ?? tenderRes.data.totalTenders ?? 0;
      const users = userRes.data.totalUsers ?? 0;
      const proposals = proposalRes.data.count ?? proposalRes.data.total ?? 0;

      setTotalTenders(tenders);
      setTotalUsers(users);
      setTotalProposals(proposals);

      setChartData([
        { name: 'Tenders', value: tenders },
        { name: 'Users', value: users },
        { name: 'Proposals', value: proposals },
      ]);
    } catch (err) {
      console.error('❌ Error fetching counts:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white p-6 md:p-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <h1 className="text-4xl font-bold text-blue-700">Admin Dashboard</h1>
        <div className="relative">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-md transition"
          >
            <Plus size={18} />
            Actions
            <ChevronDown size={16} />
          </button>
          {showOptions && (
            <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg border w-56 z-50">
              <button
                onClick={() => navigate('/ManageTenders')}
                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-100 text-sm"
              >
                📄 Manage Tenders
              </button>
              <button
                onClick={() => navigate('/ManageUsers')}
                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-100 text-sm"
              >
                👥 Manage Users
              </button>
              <button
                onClick={() => navigate('/ViewProposal')}
                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-100 text-sm"
              >
                📥 Manage Proposals
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <DashboardCard
          title="Total Tenders"
          value={totalTenders}
          icon={<FileText className="text-blue-600" />}
          border="border-blue-500"
        />
        <DashboardCard
          title="Registered Users"
          value={totalUsers}
          icon={<Users className="text-green-600" />}
          border="border-green-500"
        />
        <DashboardCard
          title="Proposals Submitted"
          value={totalProposals}
          icon={<Inbox className="text-purple-600" />}
          border="border-purple-500"
        />
      </div>

      {/* Pie Chart */}
      <div className="bg-white rounded-xl shadow-xl p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-6">📊 Count Distribution Overview</h2>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={110}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// Reusable Card Component
const DashboardCard = ({ title, value, icon, border }) => (
  <div className={`bg-white border-l-4 ${border} rounded-xl shadow-md p-6`}>
    <div className="flex items-center gap-4">
      <div className="bg-gray-100 p-2 rounded-full">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  </div>
);

export default Admin;
