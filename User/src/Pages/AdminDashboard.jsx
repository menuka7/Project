import React, { useState, useEffect } from "react";
import { Users, BookOpen, DollarSign, LayoutDashboard, Search, Bell, Settings, TrendingUp, MoreVertical, ShieldCheck, AlertCircle } from "lucide-react";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock Data
  const [recentUsers, setRecentUsers] = useState([]);
  const [stats, setStats] = useState([
    { title: "Total Users", value: "0", change: "...", isPositive: true, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Active Courses", value: "0", change: "...", isPositive: true, icon: BookOpen, color: "text-purple-600", bg: "bg-purple-50" },
    { title: "Monthly Revenue", value: "$0", change: "...", isPositive: true, icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
    { title: "System Alerts", value: "0", change: "Requires Action", isPositive: false, icon: AlertCircle, color: "text-red-600", bg: "bg-red-50" }
  ]);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        
        const usersRes = await fetch("http://localhost:5000/api/users", { headers });
        if (usersRes.ok) {
          const userList = await usersRes.json();
          // Take last 4 users
          const mappedUsers = userList.slice(-4).map(u => ({
            id: u._id,
            name: u.name,
            role: u.role,
            email: u.email,
            status: "Active",
            date: new Date().toLocaleDateString()
          }));
          setRecentUsers(mappedUsers);
          
          setStats(prev => {
            const newStats = [...prev];
            newStats[0].value = userList.length.toString();
            return newStats;
          });
        }
      } catch (err) {
        console.error("Admin dashboard fetch error", err);
      }
    };
    loadStats();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pt-20 flex">
      
      {/* Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 fixed h-full top-20 left-0 z-20 hidden lg:block border-r border-slate-800">
        <div className="p-6">
          <div className="flex items-center text-white font-bold text-xl mb-8">
            <ShieldCheck className="w-6 h-6 mr-2 text-blue-500" /> Admin Portal
          </div>
          
          <nav className="space-y-1">
            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 mt-8">Management</p>
            {[
              { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
              { id: 'users', icon: Users, label: 'Users & Roles' },
              { id: 'courses', icon: BookOpen, label: 'Content Management' },
              { id: 'financials', icon: DollarSign, label: 'Financials' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium ${
                  activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon className={`w-5 h-5 mr-3 ${activeTab === item.id ? 'text-white' : 'text-slate-400'}`} />
                {item.label}
              </button>
            ))}

            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 mt-8">System</p>
            <button className="w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium hover:bg-slate-800 hover:text-white">
              <Settings className="w-5 h-5 mr-3 text-slate-400" /> Settings
            </button>
          </nav>
        </div>
        
        <div className="absolute bottom-20 left-0 w-full p-6">
          <div className="bg-slate-800 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
              SA
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Super Admin</p>
              <p className="text-slate-400 text-xs text-green-400 flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-1.5"></span> Online</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 relative min-h-screen pb-20">
        
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 sticky top-20 z-10">
          <div className="flex items-center justify-between px-6 lg:px-10 py-4">
            <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeTab.replace('-', ' ')}</h1>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2">
                <Search className="w-4 h-4 text-gray-500 mr-2" />
                <input type="text" placeholder="Search across portal..." className="bg-transparent border-none focus:outline-none text-sm w-48" />
              </div>
              <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 lg:p-10">
          
          {activeTab === 'overview' && (
            <div className="animate-fade-in space-y-8">
              
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 transform hover:-translate-y-1 transition-transform">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                        {stat.change}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-gray-500 text-sm font-semibold mb-1">{stat.title}</h3>
                      <p className="text-3xl font-black text-gray-900">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts & Tables Area */}
              <div className="grid lg:grid-cols-3 gap-8">
                
                {/* Revenue Chart Placeholder */}
                <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-900">Revenue Overview</h3>
                    <select className="bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700 py-1.5 px-3 rounded-lg focus:outline-none">
                      <option>Last 30 Days</option>
                      <option>This Year</option>
                    </select>
                  </div>
                  <div className="h-64 flex items-end justify-between gap-2 pb-4 border-b border-gray-100 px-2">
                    {/* Simulated Bars */}
                    {[40, 60, 45, 80, 65, 90, 75, 100].map((height, i) => (
                      <div key={i} className="w-full bg-blue-100 rounded-t-sm hover:bg-blue-200 transition-colors relative group">
                        <div className="absolute bottom-0 w-full bg-blue-600 rounded-t-md" style={{height: `${height}%`}}></div>
                        {/* Tooltip */}
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded font-bold whitespace-nowrap transition-opacity">
                          ${height * 100}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs font-bold text-gray-400 mt-4 px-2">
                    <span>Oct 1</span>
                    <span>Oct 8</span>
                    <span>Oct 15</span>
                    <span>Oct 22</span>
                  </div>
                </div>

                {/* Recent Users List */}
                <div className="lg:col-span-1 bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-900">Recent Signups</h3>
                    <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
                  </div>
                  <div className="space-y-5">
                    {recentUsers.map(user => (
                      <div key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm line-clamp-1">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.role}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                            user.status === 'Active' ? 'bg-green-50 text-green-600' :
                            user.status === 'Pending' ? 'bg-orange-50 text-orange-600' :
                            'bg-red-50 text-red-600'
                          }`}>
                            {user.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Placeholder for other tabs */}
          {(activeTab === 'users' || activeTab === 'courses' || activeTab === 'financials') && (
            <div className="animate-fade-in text-center py-32 bg-white rounded-3xl shadow-sm border border-gray-100">
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings className="w-12 h-12 text-blue-500 animate-[spin_3s_linear_infinite]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 capitalize">{activeTab.replace('-', ' ')} Module</h3>
              <p className="text-gray-500 mx-auto max-w-md mb-8 leading-relaxed">
                Detailed administrative controls for {activeTab.replace('-', ' ')} are being deployed in this workspace. Check back soon for the finalized premium interface.
              </p>
              <button onClick={() => setActiveTab('overview')} className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md">
                Back to Dashboard
              </button>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
