import React, { useState } from "react";
import { 
  User,
  Search,
  Filter,
  Download,
  UserPlus,
  Mail,
  Phone,
  Calendar,
  MapPin,
  FileText,
  BookOpen,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  ChevronDown,
  ChevronUp
} from "lucide-react";

// Status Badge Component
function StatusBadge({ status }) {
  const styles = {
    active: "bg-green-500/20 text-green-400 border-green-500/30",
    inactive: "bg-gray-500/20 text-gray-400 border-gray-500/30",
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    suspended: "bg-red-500/20 text-red-400 border-red-500/30",
  };

  const icons = {
    active: CheckCircle,
    inactive: XCircle,
    pending: Clock,
    suspended: XCircle,
  };

  const Icon = icons[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
      <Icon className="w-3 h-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// User Row with Expandable Details
function UserRow({ user, onView, onEdit, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {/* Main Row */}
      <tr className="hover:bg-slate-700/20 transition-colors border-b border-slate-700/50">
        <td className="px-4 sm:px-6 py-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 hover:bg-slate-700/50 rounded transition-colors"
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>
        </td>
        <td className="px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <span className="text-blue-400 font-semibold text-sm">
                {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </span>
            </div>
            <div>
              <div className="text-sm font-medium text-white">{user.name}</div>
              <div className="text-xs text-slate-400">{user.email}</div>
            </div>
          </div>
        </td>
        <td className="hidden md:table-cell px-4 sm:px-6 py-4">
          <div className="text-sm text-slate-300">{user.phone}</div>
        </td>
        <td className="hidden lg:table-cell px-4 sm:px-6 py-4">
          <div className="text-sm text-slate-300">{user.location}</div>
        </td>
        <td className="px-4 sm:px-6 py-4">
          <StatusBadge status={user.status} />
        </td>
        <td className="hidden sm:table-cell px-4 sm:px-6 py-4">
          <div className="text-sm text-slate-400">{user.joinedDate}</div>
        </td>
        <td className="px-4 sm:px-6 py-4 text-right">
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => onView(user)}
              className="p-1.5 hover:bg-slate-700/50 rounded transition-colors"
              title="View Details"
            >
              <Eye className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => onEdit(user)}
              className="p-1.5 hover:bg-slate-700/50 rounded transition-colors"
              title="Edit User"
            >
              <Edit className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => onDelete(user)}
              className="p-1.5 hover:bg-slate-700/50 rounded transition-colors"
              title="Delete User"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          </div>
        </td>
      </tr>

      {/* Expanded Details Row */}
      {isExpanded && (
        <tr className="bg-slate-700/10 border-b border-slate-700/50">
          <td colSpan="7" className="px-4 sm:px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Visa Applications */}
              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <h4 className="text-sm font-semibold text-white">Visa Applications</h4>
                </div>
                {user.visaApplications.length > 0 ? (
                  <div className="space-y-2">
                    {user.visaApplications.map((visa, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-700/30">
                        <div>
                          <div className="text-sm text-white font-medium">{visa.type}</div>
                          <div className="text-xs text-slate-400">{visa.id}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-white">₹{visa.amount.toLocaleString('en-IN')}</div>
                          <StatusBadge status={visa.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-slate-400 italic">No visa applications</div>
                )}
              </div>

              {/* Course Purchases */}
              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-green-400" />
                  <h4 className="text-sm font-semibold text-white">Course Purchases</h4>
                </div>
                {user.coursePurchases.length > 0 ? (
                  <div className="space-y-2">
                    {user.coursePurchases.map((course, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-700/30">
                        <div>
                          <div className="text-sm text-white font-medium">{course.name}</div>
                          <div className="text-xs text-slate-400">{course.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-white">₹{course.price.toLocaleString('en-IN')}</div>
                          <div className="text-xs text-green-400">{course.progress}% Complete</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-slate-400 italic">No course purchases</div>
                )}
              </div>

              {/* Additional Info */}
              <div className="md:col-span-2 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <h4 className="text-sm font-semibold text-white mb-3">Account Information</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <div className="text-slate-400 mb-1">Last Login</div>
                    <div className="text-white">{user.lastLogin}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 mb-1">Total Spent</div>
                    <div className="text-white">₹{user.totalSpent.toLocaleString('en-IN')}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 mb-1">Auth Provider</div>
                    <div className="text-white">{user.authProvider}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 mb-1">User ID</div>
                    <div className="text-white font-mono text-xs">{user.id}</div>
                  </div>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

// Mobile Card View
function UserCard({ user, onView, onEdit, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="p-4 border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
            <span className="text-blue-400 font-semibold">
              {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white mb-1">{user.name}</div>
            <div className="text-xs text-slate-400 truncate">{user.email}</div>
            <div className="text-xs text-slate-400 mt-1">{user.phone}</div>
          </div>
        </div>
        <StatusBadge status={user.status} />
      </div>

      <div className="flex items-center gap-2 mb-3 text-xs text-slate-400">
        <MapPin className="w-3 h-3" />
        <span>{user.location}</span>
        <span className="mx-1">•</span>
        <Calendar className="w-3 h-3" />
        <span>{user.joinedDate}</span>
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 text-sm text-white transition-colors mb-3"
      >
        {isExpanded ? (
          <>
            <ChevronUp className="w-4 h-4" />
            Hide Details
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4" />
            Show Details
          </>
        )}
      </button>

      {isExpanded && (
        <div className="space-y-3 mb-3">
          {/* Visa Applications */}
          <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-blue-400" />
              <h4 className="text-sm font-semibold text-white">Visa Applications</h4>
            </div>
            {user.visaApplications.length > 0 ? (
              <div className="space-y-2">
                {user.visaApplications.map((visa, idx) => (
                  <div key={idx} className="text-xs p-2 rounded bg-slate-700/30">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white font-medium">{visa.type}</span>
                      <StatusBadge status={visa.status} />
                    </div>
                    <div className="text-slate-400">{visa.id} • ₹{visa.amount.toLocaleString('en-IN')}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400 italic">No visa applications</div>
            )}
          </div>

          {/* Course Purchases */}
          <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-green-400" />
              <h4 className="text-sm font-semibold text-white">Course Purchases</h4>
            </div>
            {user.coursePurchases.length > 0 ? (
              <div className="space-y-2">
                {user.coursePurchases.map((course, idx) => (
                  <div key={idx} className="text-xs p-2 rounded bg-slate-700/30">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white font-medium">{course.name}</span>
                      <span className="text-white">₹{course.price.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="text-slate-400">{course.date} • {course.progress}% Complete</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400 italic">No course purchases</div>
            )}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => onView(user)}
          className="flex-1 py-2 px-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 text-white text-sm transition-colors flex items-center justify-center gap-2"
        >
          <Eye className="w-4 h-4" />
          View
        </button>
        <button
          onClick={() => onEdit(user)}
          className="flex-1 py-2 px-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 text-white text-sm transition-colors flex items-center justify-center gap-2"
        >
          <Edit className="w-4 h-4" />
          Edit
        </button>
        <button
          onClick={() => onDelete(user)}
          className="py-2 px-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function Users() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Sample user data (in production, this would come from Supabase)
  const users = [
    {
      id: "uuid-001",
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
      phone: "+91 98765 43210",
      location: "Mumbai, India",
      status: "active",
      joinedDate: "2024-01-15",
      lastLogin: "2024-12-04 10:30 AM",
      authProvider: "Email/Password",
      totalSpent: 67700,
      visaApplications: [
        { id: "VW-001", type: "Work Visa", amount: 37500, status: "completed" },
      ],
      coursePurchases: [
        { name: "IELTS Preparation", price: 15000, date: "2024-11-01", progress: 65 },
        { name: "Visa Interview Skills", price: 8500, date: "2024-10-15", progress: 100 },
      ],
    },
    {
      id: "uuid-002",
      name: "Priya Patel",
      email: "priya.patel@example.com",
      phone: "+91 87654 32109",
      location: "Ahmedabad, India",
      status: "active",
      joinedDate: "2024-02-20",
      lastLogin: "2024-12-03 03:45 PM",
      authProvider: "Google",
      totalSpent: 41700,
      visaApplications: [
        { id: "VS-002", type: "Student Visa", amount: 29200, status: "pending" },
      ],
      coursePurchases: [
        { name: "PTE Academic", price: 12500, date: "2024-11-15", progress: 40 },
      ],
    },
    {
      id: "uuid-003",
      name: "Amit Kumar",
      email: "amit.kumar@example.com",
      phone: "+91 76543 21098",
      location: "Delhi, India",
      status: "active",
      joinedDate: "2024-03-10",
      lastLogin: "2024-12-04 09:15 AM",
      authProvider: "Email/Password",
      totalSpent: 12500,
      visaApplications: [],
      coursePurchases: [
        { name: "TOEFL Preparation", price: 12500, date: "2024-11-20", progress: 25 },
      ],
    },
    {
      id: "uuid-004",
      name: "Sneha Reddy",
      email: "sneha.reddy@example.com",
      phone: "+91 65432 10987",
      location: "Hyderabad, India",
      status: "inactive",
      joinedDate: "2024-01-05",
      lastLogin: "2024-10-15 02:20 PM",
      authProvider: "Email/Password",
      totalSpent: 37500,
      visaApplications: [
        { id: "VW-004", type: "Work Visa", amount: 37500, status: "failed" },
      ],
      coursePurchases: [],
    },
    {
      id: "uuid-005",
      name: "Vikram Singh",
      email: "vikram.singh@example.com",
      phone: "+91 54321 09876",
      location: "Bangalore, India",
      status: "pending",
      joinedDate: "2024-12-01",
      lastLogin: "2024-12-04 08:00 AM",
      authProvider: "Google",
      totalSpent: 0,
      visaApplications: [],
      coursePurchases: [],
    },
  ];

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Handlers
  const handleView = (user) => {
    console.log("View user:", user);
    // In production: Open modal or navigate to user detail page
  };

  const handleEdit = (user) => {
    console.log("Edit user:", user);
    // In production: Open edit modal with user data
  };

  const handleDelete = (user) => {
    console.log("Delete user:", user);
    // In production: Show confirmation dialog then delete
  };

  const handleNewUser = () => {
    console.log("Create new user");
    // In production: Open create user modal
  };

  // Calculate stats
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === "active").length;
  const totalRevenue = users.reduce((sum, u) => sum + u.totalSpent, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Users Management</h1>
          <p className="text-slate-400">Manage user accounts, visa applications, and course enrollments</p>
        </div>
        <button
          onClick={handleNewUser}
          className="px-4 py-2 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 border border-blue-500/30 text-white text-sm transition-all flex items-center gap-2 w-fit"
        >
          <UserPlus className="w-4 h-4" />
          New User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-2">
            <User className="w-5 h-5 text-blue-400" />
            <span className="text-sm text-slate-400">Total Users</span>
          </div>
          <div className="text-2xl font-bold text-white">{totalUsers}</div>
        </div>
        <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-sm text-slate-400">Active Users</span>
          </div>
          <div className="text-2xl font-bold text-white">{activeUsers}</div>
        </div>
        <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span className="text-sm text-slate-400">Total Revenue</span>
          </div>
          <div className="text-2xl font-bold text-white">₹{totalRevenue.toLocaleString('en-IN')}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 sm:p-5 rounded-xl bg-slate-800/50 border border-slate-700/50">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
            />
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-2.5 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm appearance-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
            <button className="px-4 py-2.5 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 text-white text-sm transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Users Table - Desktop */}
      <div className="hidden lg:block rounded-xl bg-slate-800/50 border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/30 border-b border-slate-700/50">
              <tr>
                <th className="px-6 py-4 w-12"></th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Joined
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-slate-400">
                    No users found matching your criteria
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Users Cards - Mobile/Tablet */}
      <div className="lg:hidden rounded-xl bg-slate-800/50 border border-slate-700/50 overflow-hidden">
        {filteredUsers.length === 0 ? (
          <div className="px-6 py-12 text-center text-slate-400">
            No users found matching your criteria
          </div>
        ) : (
          filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      {/* Pagination */}
      {filteredUsers.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-0">
          <div className="text-xs sm:text-sm text-slate-400">
            Showing {filteredUsers.length} of {users.length} users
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
  );
}