import React, { useState, useEffect } from "react";
import { BookOpen, Clock, Award, FileText, CheckCircle, PlayCircle, Calendar, Download, TrendingUp } from "lucide-react";

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const storedUser = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        
        const headers = { Authorization: `Bearer ${token}` };
        
        // Fetch Enrollments
        const enrollRes = await fetch("http://localhost:5000/api/enrollments/my-enrollments", { headers });
        if (enrollRes.ok) {
           const enrollData = await enrollRes.json();
           const mappedCourses = enrollData.map(e => ({
             id: e._id,
             title: e.course?.title || "Unknown Course",
             progress: e.progress || 0,
             nextLesson: "Continue where you left off",
             instructor: e.course?.instructor?.name || "Expert Instructor",
             image: e.course?.image || "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400",
             totalLessons: 20,
             completedLessons: Math.floor((e.progress || 0) / 5)
           }));
           setEnrolledCourses(mappedCourses);
        }
      } catch (err) {
        console.error("Dashboard error:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-12 font-sans">
      
      {/* Dashboard Header */}
      <div className="bg-indigo-950 text-white pt-10 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2000")'}}></div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-6 mb-6 md:mb-0">
            <div className="w-20 h-20 rounded-full bg-blue-100 border-4 border-indigo-500 overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" alt="Student Profile" className="w-full h-full object-cover" />
            </div>

            <div>
              <h1 className="text-3xl font-bold mb-1">Welcome back, {storedUser ? storedUser.name : "Student"}!</h1>
              <p className="text-indigo-200">Software Engineering Track • Enrolled Sept 2023</p>
            </div>


          </div>
          <div className="flex gap-4">
            <div className="bg-indigo-900/50 backdrop-blur-md px-6 py-3 rounded-2xl border border-indigo-800 flex flex-col items-center">
              <span className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">Avg Score</span>
              <span className="text-2xl font-black text-green-400">92%</span>
            </div>
            <div className="bg-indigo-900/50 backdrop-blur-md px-6 py-3 rounded-2xl border border-indigo-800 flex flex-col items-center">
              <span className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">Attendance</span>
              <span className="text-2xl font-black text-blue-400">98%</span>
            </div>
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
                  { id: 'overview', icon: TrendingUp, label: 'Dashboard Overview' },
                  { id: 'courses', icon: BookOpen, label: 'My Courses' },
                  { id: 'assignments', icon: FileText, label: 'Assignments' },
                  { id: 'certificates', icon: Award, label: 'Certificates' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center px-5 py-3.5 rounded-2xl transition-all font-semibold ${
                      activeTab === item.id 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 mr-3 ${activeTab === item.id ? 'text-white' : 'text-gray-400'}`} />
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="mt-8 p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                <h4 className="font-bold text-blue-900 text-sm mb-2">Need Help?</h4>
                <p className="text-blue-700 text-xs mb-4">Contact your student success advisor for guidance.</p>
                <button className="bg-white text-blue-700 font-bold text-xs px-4 py-2 rounded-lg border border-blue-200 hover:bg-blue-600 hover:text-white transition-colors w-full">
                  Message Advisor
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 space-y-8">
            
            {/* Active Tab Content: Overview */}
            {activeTab === 'overview' && (
              <div className="animate-fade-in space-y-8">
                
                {/* Continue Learning Section */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <PlayCircle className="w-6 h-6 mr-3 text-blue-600" /> Continue Learning
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {enrolledCourses.map(course => (
                      <div key={course.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow flex flex-col group">
                        <div className="flex gap-4 mb-5">
                          <img src={course.image} alt={course.title} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
                          <div>
                            <h3 className="font-bold text-gray-900 line-clamp-2 leading-tight mb-1">{course.title}</h3>
                            <p className="text-xs text-gray-500 font-medium">By {course.instructor}</p>
                          </div>
                        </div>
                        
                        <div className="mb-4 flex-grow">
                          <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                            <span>Progress</span>
                            <span className="text-blue-600">{course.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
                          </div>
                          <p className="text-xs text-gray-500 font-medium mt-2 text-right">
                            {course.completedLessons} of {course.totalLessons} lessons completed
                          </p>
                        </div>
                        
                        <div className="pt-4 border-t border-gray-100">
                          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Up Next</p>
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-900 truncate pr-4">{course.nextLesson}</p>
                            <button className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                              <PlayCircle className="w-5 h-5 fill-current" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Assignments Section */}
                  <section>
                    <div className="flex justify-between items-end mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                        <FileText className="w-6 h-6 mr-3 text-orange-500" /> Tasks Due
                      </h2>
                      <button className="text-blue-600 text-sm font-bold hover:underline" onClick={() => setActiveTab('assignments')}>View All</button>
                    </div>
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                      {assignments.map((assignment, idx) => (
                        <div key={assignment.id} className={`p-5 flex items-start gap-4 ${idx !== assignments.length - 1 ? 'border-b border-gray-100' : ''}`}>
                          <div className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${assignment.status === 'submitted' ? 'bg-green-500' : 'bg-orange-500 animate-pulse'}`}></div>
                          <div className="flex-grow">
                            <h4 className={`font-bold text-gray-900 mb-1 ${assignment.status === 'submitted' ? 'line-through text-gray-500' : ''}`}>{assignment.title}</h4>
                            <p className="text-xs text-gray-500 font-medium">{assignment.course}</p>
                          </div>
                          <div className="text-right">
                            {assignment.status === 'submitted' ? (
                              <span className="inline-flex items-center text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-md">
                                <CheckCircle className="w-3 h-3 mr-1" /> Done
                              </span>
                            ) : (
                              <span className="text-xs font-bold text-red-500 block w-24">
                                Due: {assignment.dueDate}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Upcoming Schedule */}
                  <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                      <Calendar className="w-6 h-6 mr-3 text-purple-600" /> Upcoming Classes
                    </h2>
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 space-y-6">
                      <div className="flex gap-5 relative before:absolute before:inset-y-0 before:left-6 before:w-0.5 before:bg-gray-100">
                        <div className="w-12 text-center text-sm font-bold text-gray-500 leading-tight pt-1 bg-white relative z-10">10:00<br/>AM</div>
                        <div className="flex-1 bg-purple-50 rounded-2xl p-4 border border-purple-100">
                          <h4 className="font-bold text-purple-900">Live Q&A: React Hooks</h4>
                          <p className="text-purple-700 text-xs mt-1 flex items-center"><Clock className="w-3 h-3 mr-1"/> 10:00 AM - 11:30 AM</p>
                          <button className="mt-3 text-xs font-bold bg-purple-600 text-white px-4 py-1.5 rounded-lg hover:bg-purple-700 transition-colors">Join Zoom</button>
                        </div>
                      </div>
                      <div className="flex gap-5 relative before:absolute before:top-0 before:bottom-1/2 before:left-6 before:w-0.5 before:bg-gray-100">
                        <div className="w-12 text-center text-sm font-bold text-gray-500 leading-tight pt-1 bg-white relative z-10">02:00<br/>PM</div>
                        <div className="flex-1 bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
                          <h4 className="font-bold text-indigo-900">1-on-1 Mentorship</h4>
                          <p className="text-indigo-700 text-xs mt-1 flex items-center"><Clock className="w-3 h-3 mr-1"/> 2:00 PM - 2:45 PM</p>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            )}

            {activeTab === 'certificates' && (
              <div className="animate-fade-in text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Certificates Yet</h3>
                <p className="text-gray-500 max-w-sm mx-auto mb-8">
                  Complete your courses to earn industry-recognized certifications. You're 68% of the way there in your Web Dev track!
                </p>
                <button onClick={() => setActiveTab('overview')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all">
                  Keep Learning
                </button>
              </div>
            )}

            {(activeTab === 'assignments' || activeTab === 'courses') && (
              <div className="animate-fade-in text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
                 <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <Clock className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Detailed View In Progress</h3>
                <p className="text-gray-500 max-w-sm mx-auto">This section of the portal is currently receiving a premium UI update. Check your dashboard overview for immediate tracking.</p>
                <button onClick={() => setActiveTab('overview')} className="mt-8 text-blue-600 font-bold hover:underline">
                  Back to Dashboard
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
