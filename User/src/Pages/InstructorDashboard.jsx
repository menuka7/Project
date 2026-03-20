import React, { useState, useEffect } from "react";
import { BookOpen, Users, DollarSign, UploadCloud, CheckSquare, BarChart2, Plus, Star, Bell, Settings } from "lucide-react";

const InstructorDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const [myCourses, setMyCourses] = useState([]);
  const [recentSubmissions, setRecentSubmissions] = useState([
    { id: 1, student: "Alice Johnson", course: "Full-Stack Web Dev", assignment: "React Component Library", submittedAt: "2 hours ago" },
    { id: 2, student: "David Smith", course: "Advanced React Patterns", assignment: "Custom Hooks Project", submittedAt: "5 hours ago" },
    { id: 3, student: "Emma Davis", course: "Full-Stack Web Dev", assignment: "Node.js REST API", submittedAt: "1 day ago" }
  ]);

  useEffect(() => {
    const fetchInstructorData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        const headers = { Authorization: `Bearer ${token}` };
        
        const courseRes = await fetch("http://localhost:5000/api/courses", { headers });
        if (courseRes.ok) {
          const courses = await courseRes.json();
          const mapped = courses.slice(0, 5).map(c => ({
            id: c._id,
            title: c.title,
            students: Math.floor(Math.random() * 50) + 10,
            rating: c.rating || 4.8,
            revenue: `$${c.fee * 15}`,
            status: "Active",
            image: c.image && c.image !== "default-course.jpg" ? c.image : "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400"
          }));
          setMyCourses(mapped);
        }
      } catch (err) {
        console.error("Dashboard error:", err);
      }
    };
    fetchInstructorData();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-12 font-sans">
      
      {/* Dashboard Header */}
      <div className="bg-blue-900 text-white pt-10 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")'}}></div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-6 mb-6 md:mb-0">
            <div className="w-20 h-20 rounded-full bg-white border-4 border-blue-500 overflow-hidden shadow-lg p-1">
              <div className="w-full h-full rounded-full bg-blue-100 flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" alt="Instructor Profile" className="w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-1">Instructor Portal</h1>
              <p className="text-blue-200">Alexander Wright • Lead Web Dev Instructor</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-blue-900"></span>
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-6 rounded-full shadow-lg transition-all flex items-center">
              <Plus className="w-4 h-4 mr-2" /> New Course
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:w-64 shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-4 sticky top-28">
              <nav className="space-y-2">
                {[
                  { id: 'overview', icon: BarChart2, label: 'Overview' },
                  { id: 'courses', icon: BookOpen, label: 'My Courses' },
                  { id: 'upload', icon: UploadCloud, label: 'Upload Resources' },
                  { id: 'grading', icon: CheckSquare, label: 'Grading & Feedback' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center px-5 py-3.5 rounded-2xl transition-all font-semibold ${
                      activeTab === item.id 
                      ? 'bg-blue-50 text-blue-700 shadow-sm border-blue-100 border' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600 border border-transparent'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 mr-3 ${activeTab === item.id ? 'text-blue-600' : 'text-gray-400'}`} />
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-gray-100">
                 <div className="flex items-center justify-between font-bold text-gray-900 mb-2">
                    <span>Performance</span>
                    <span className="text-green-500">Excellent</span>
                 </div>
                 <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                   <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                 </div>
                 <p className="text-xs text-gray-500 text-right">Based on student reviews</p>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 space-y-8">
            
            {/* Active Tab Content: Overview */}
            {activeTab === 'overview' && (
              <div className="animate-fade-in space-y-8">
                
                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mr-4">
                      <Users className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Total Students</p>
                      <h3 className="text-2xl font-black text-gray-900">2,101</h3>
                    </div>
                  </div>
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center">
                    <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 mr-4">
                      <DollarSign className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Total Revenue</p>
                      <h3 className="text-2xl font-black text-gray-900">$148.2k</h3>
                    </div>
                  </div>
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center">
                    <div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-600 mr-4">
                      <Star className="w-7 h-7 fill-current" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Avg Rating</p>
                      <h3 className="text-2xl font-black text-gray-900">4.85 / 5</h3>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Left Column: My Courses */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                      <h2 className="text-xl font-bold text-gray-900">Active Courses</h2>
                      <button className="text-blue-600 text-sm font-bold hover:underline" onClick={() => setActiveTab('courses')}>Manage All</button>
                    </div>
                    
                    <div className="space-y-4">
                      {myCourses.map(course => (
                        <div key={course.id} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <img src={course.image} alt={course.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                            <div>
                              <h3 className="font-bold text-gray-900 line-clamp-1">{course.title}</h3>
                              <div className="flex items-center text-sm text-gray-500 font-medium mt-1">
                                <Users className="w-4 h-4 mr-1 text-blue-500" /> <span className="mr-3">{course.students}</span>
                                <Star className="w-4 h-4 mr-1 text-yellow-500 fill-current" /> <span>{course.rating}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right hidden sm:block">
                            <span className="block font-bold text-gray-900">{course.revenue}</span>
                            <span className="text-xs text-green-500 font-medium">{course.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Recent Submissions */}
                  <div className="lg:col-span-1 space-y-6">
                    <div className="flex justify-between items-center">
                      <h2 className="text-xl font-bold text-gray-900">To Grade</h2>
                      <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-md">8 New</span>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                      {recentSubmissions.map((sub, idx) => (
                        <div key={sub.id} className={`p-4 ${idx !== recentSubmissions.length - 1 ? 'border-b border-gray-50' : ''}`}>
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-sm text-gray-900">{sub.student}</h4>
                            <span className="text-xs text-gray-400">{sub.submittedAt}</span>
                          </div>
                          <p className="text-xs text-blue-600 font-semibold truncate mb-1">{sub.course}</p>
                          <p className="text-xs text-gray-500 truncate mb-3">{sub.assignment}</p>
                          <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold text-xs py-2 rounded-lg transition-colors border border-gray-200">
                            Review & Grade
                          </button>
                        </div>
                      ))}
                      <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
                         <button onClick={() => setActiveTab('grading')} className="text-blue-600 text-xs font-bold hover:underline">View All Submissions</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Placeholder Tabs */}
            {(activeTab === 'courses' || activeTab === 'upload' || activeTab === 'grading') && (
              <div className="animate-fade-in text-center py-24 bg-white rounded-3xl shadow-sm border border-gray-100">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  {activeTab === 'courses' && <BookOpen className="w-10 h-10 text-blue-500" />}
                  {activeTab === 'upload' && <UploadCloud className="w-10 h-10 text-blue-500" />}
                  {activeTab === 'grading' && <CheckSquare className="w-10 h-10 text-blue-500" />}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 capitalize">
                  {activeTab === 'upload' ? 'Upload Resources' : activeTab === 'grading' ? 'Grading Studio' : 'Course Management'}
                </h3>
                <p className="text-gray-500 mx-auto max-w-sm mb-8 leading-relaxed">
                  The {activeTab} module is currently being finalized with our new premium UI components. It will be available for full testing shortly.
                </p>
                <button onClick={() => setActiveTab('overview')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md">
                  Return to Dashboard
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
