import React, { useState } from "react";
import { 
  DollarSign, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Calendar,
  MoreVertical
} from "lucide-react";

// Stat Card Component
function StatCard({ title, value, change, Icon, iconColor, isPositive }) {
  return (
    <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/70 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg ${iconColor}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className={`text-sm font-semibold flex items-center gap-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </span>
      </div>
      <div className="text-slate-400 text-sm mb-1">{title}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}

// Transaction Status Badge
function StatusBadge({ status }) {
  const styles = {
    completed: "bg-green-500/20 text-green-400 border-green-500/30",
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    failed: "bg-red-500/20 text-red-400 border-red-500/30",
  };

  const icons = {
    completed: CheckCircle,
    pending: Clock,
    failed: XCircle,
  };

  const Icon = icons[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
      <Icon className="w-3 h-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function Payments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  // Sample transaction data
  const transactions = [
    {
      id: "TXN-001",
      applicant: "John Smith",
      visaType: "Work Visa",
      amount: 37500.00,
      status: "completed",
      date: "2024-12-04",
      method: "Credit Card",
      reference: "REF-2024-001"
    },
    {
      id: "TXN-002",
      applicant: "Sarah Johnson",
      visaType: "Student Visa",
      amount: 29200.00,
      status: "completed",
      date: "2024-12-03",
      method: "Bank Transfer",
      reference: "REF-2024-002"
    },
    {
      id: "TXN-003",
      applicant: "Michael Chen",
      visaType: "Tourist Visa",
      amount: 12500.00,
      status: "pending",
      date: "2024-12-03",
      method: "Credit Card",
      reference: "REF-2024-003"
    },
    {
      id: "TXN-004",
      applicant: "Emma Wilson",
      visaType: "Business Visa",
      amount: 41700.00,
      status: "completed",
      date: "2024-12-02",
      method: "UPI",
      reference: "REF-2024-004"
    },
    {
      id: "TXN-005",
      applicant: "David Brown",
      visaType: "Family Visa",
      amount: 33400.00,
      status: "failed",
      date: "2024-12-02",
      method: "Credit Card",
      reference: "REF-2024-005"
    },
    {
      id: "TXN-006",
      applicant: "Lisa Anderson",
      visaType: "Work Visa",
      amount: 37500.00,
      status: "completed",
      date: "2024-12-01",
      method: "Bank Transfer",
      reference: "REF-2024-006"
    },
    {
      id: "TXN-007",
      applicant: "James Martinez",
      visaType: "Student Visa",
      amount: 29200.00,
      status: "pending",
      date: "2024-12-01",
      method: "Credit Card",
      reference: "REF-2024-007"
    },
    {
      id: "TXN-008",
      applicant: "Maria Garcia",
      visaType: "Tourist Visa",
      amount: 12500.00,
      status: "completed",
      date: "2024-11-30",
      method: "Debit Card",
      reference: "REF-2024-008"
    },
  ];

  // Filter transactions
  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = 
      txn.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.reference.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || txn.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const totalRevenue = transactions
    .filter(t => t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0);
  
  const pendingAmount = transactions
    .filter(t => t.status === "pending")
    .reduce((sum, t) => sum + t.amount, 0);
  
  const completedCount = transactions.filter(t => t.status === "completed").length;
  const failedCount = transactions.filter(t => t.status === "failed").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Payments</h1>
          <p className="text-slate-400">Manage and track all payment transactions</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 border border-blue-500/30 text-white text-sm transition-all flex items-center gap-2 w-fit">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={`₹${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          change="+12.5%"
          Icon={DollarSign}
          iconColor="bg-green-500/20 text-green-400"
          isPositive={true}
        />
        <StatCard
          title="Pending Payments"
          value={`₹${pendingAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          change="+5.2%"
          Icon={Clock}
          iconColor="bg-yellow-500/20 text-yellow-400"
          isPositive={true}
        />
        <StatCard
          title="Completed"
          value={completedCount}
          change="+8.3%"
          Icon={CheckCircle}
          iconColor="bg-blue-500/20 text-blue-400"
          isPositive={true}
        />
        <StatCard
          title="Failed Transactions"
          value={failedCount}
          change="-2.1%"
          Icon={XCircle}
          iconColor="bg-red-500/20 text-red-400"
          isPositive={false}
        />
      </div>

      {/* Filters and Search */}
      <div className="p-4 sm:p-5 rounded-xl bg-slate-800/50 border border-slate-700/50">
        <div className="flex flex-col gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by applicant, ID, or reference..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
            />
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Status Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm appearance-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            {/* Date Filter */}
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm appearance-none cursor-pointer"
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="rounded-xl bg-slate-800/50 border border-slate-700/50 overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/30 border-b border-slate-700/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Transaction
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Applicant
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Visa Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Method
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-slate-400">
                    No transactions found matching your criteria
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-700/20 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-white">{txn.id}</span>
                        <span className="text-xs text-slate-400">{txn.reference}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-white">{txn.applicant}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-300">{txn.visaType}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-white">
                        ₹{txn.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={txn.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-300">{txn.date}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <CreditCard className="w-4 h-4 text-slate-400" />
                        {txn.method}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="p-1 hover:bg-slate-700/50 rounded transition-colors">
                        <MoreVertical className="w-4 h-4 text-slate-400" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden divide-y divide-slate-700/50">
          {filteredTransactions.length === 0 ? (
            <div className="px-4 py-12 text-center text-slate-400">
              No transactions found matching your criteria
            </div>
          ) : (
            filteredTransactions.map((txn) => (
              <div key={txn.id} className="p-4 hover:bg-slate-700/20 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white mb-1">{txn.id}</div>
                    <div className="text-xs text-slate-400 mb-2">{txn.reference}</div>
                    <div className="text-sm text-white font-medium mb-1">{txn.applicant}</div>
                    <div className="text-xs text-slate-400">{txn.visaType}</div>
                  </div>
                  <button className="p-1 hover:bg-slate-700/50 rounded transition-colors">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xl font-bold text-white">
                    ₹{txn.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <StatusBadge status={txn.status} />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CreditCard className="w-3 h-3 text-slate-400" />
                    {txn.method}
                  </div>
                  <div className="text-slate-400">{txn.date}</div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {filteredTransactions.length > 0 && (
          <div className="px-4 sm:px-6 py-4 border-t border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-400 text-center sm:text-left">
              Showing {filteredTransactions.length} of {transactions.length} transactions
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 rounded bg-slate-700/30 hover:bg-slate-700/50 text-white text-xs sm:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Previous
              </button>
              <button className="px-3 py-1.5 rounded bg-slate-700/30 hover:bg-slate-700/50 text-white text-xs sm:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}