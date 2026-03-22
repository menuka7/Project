import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Clock, BookOpen, User, PlayCircle, CheckCircle, FileText, Calendar, Shield, CreditCard, ChevronRight, Loader2 } from 'lucide-react';

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    // Attempt to fetch from API, but we'll use a robust fallback 
    // since the database might be empty initially.
    fetch(`http://localhost:5000/api/courses/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.message === "Course not found" || !data._id) throw new Error("Not found");
        setCourse(data);
        setLoading(false);
      })
      .catch((err) => {
        // Mock data for premium presentation while backend is empty
        setCourse({
          _id: id,
          title: "Advanced Full-Stack Web Development Masterclass",
          description: "Master modern web development by building real-world projects. Learn React, Node.js, MongoDB, and AWS deployment from scratch. This comprehensive curriculum is designed to take you from beginner to job-ready professional in 12 weeks.",
          category: "Web Development",
          level: "Intermediate",
          duration: "12 Weeks (120 Hours)",
          fee: 499,
          rating: 4.8,
          numReviews: 124,
          image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072",
          instructor: {
            name: "Sita Chhetri",
            email: "sita@example.com",
            bio: "Senior Software Engineer with 10+ years of experience at top tech firms. Ex-Google, AWS Certified Solutions Architect.",
            photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
            experience: "10 Years",
            certifications: ["AWS Solutions Architect", "MongoDB Certified Developer"]
          },
          syllabus: [
            { title: "Module 1: Frontend Fundamentals", content: "HTML5, CSS3, Modern JavaScript (ES6+), DOM Manipulation, Responsive Design." },
            { title: "Module 2: React UI Mastery", content: "Components, Hooks, State Management (Redux/Context), React Router, API Integration." },
            { title: "Module 3: Backend with Node.js & Express", content: "RESTful APIs, Middleware, Authentication (JWT), Error Handling." },
            { title: "Module 4: Database Design (MongoDB)", content: "Mongoose schemas, Aggregation Framework, Indexing, Performance." },
            { title: "Module 5: Deployment & DevOps Basics", content: "AWS EC2, S3, Docker basics, CI/CD pipelines, Nginx." }
          ],
          prerequisites: "Basic understanding of programming logic and HTML/CSS."
        });
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center pt-24">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (!course) return <div className="min-h-screen pt-32 text-center text-2xl font-bold">Course Not Found</div>;

  const handleEnrollment = async () => {
    try {
      const token = localStorage.getItem("token"); // Assuming auth token is saved here
      if (!token) {
        alert("Please login first to enroll in this course.");
        navigate('/login');
        return;
      }

      setIsProcessing(true);

      const response = await fetch("http://localhost:5000/api/payment/esewa/initiate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ courseId: course._id })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to initiate payment.");
        setIsProcessing(false);
        return;
      }

      // Create a hidden form to submit to eSewa
      const form = document.createElement("form");
      form.setAttribute("method", "POST");
      form.setAttribute("action", data.paymentUrl);

      for (const key in data.formData) {
        const hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", key);
        hiddenField.setAttribute("value", data.formData[key]);
        form.appendChild(hiddenField);
      }

      document.body.appendChild(form);
      form.submit();

    } catch (error) {
      console.error("Payment error:", error);
      alert("An error occurred while starting checkout.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20 font-sans">
      
      {/* Premium Hero Section */}
      <div className="bg-indigo-950 text-white relative py-16 px-6">
        <div className="absolute inset-0 overflow-hidden">
          <img src={course.image} alt="Background mask" className="w-full h-full object-cover opacity-10 mix-blend-overlay filter blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-blue-600/30 text-blue-300 font-semibold px-3 py-1 rounded-full text-sm border border-blue-500/30">
                {course.category}
              </span>
              <span className="flex items-center text-yellow-400 font-bold text-sm">
                <Star className="w-4 h-4 fill-current mr-1" /> {course.rating} ({course.numReviews} Reviews)
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight max-w-3xl">
              {course.title}
            </h1>
            
            <p className="text-lg text-indigo-200 mb-8 max-w-3xl line-clamp-3">
              {course.description}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-indigo-100">
              <div className="flex items-center gap-2 bg-indigo-900/50 px-4 py-2 rounded-lg border border-indigo-800/50">
                <Clock className="w-5 h-5 text-blue-400" /> {course.duration}
              </div>
              <div className="flex items-center gap-2 bg-indigo-900/50 px-4 py-2 rounded-lg border border-indigo-800/50">
                <BookOpen className="w-5 h-5 text-purple-400" /> {course.level}
              </div>
              <div className="flex items-center gap-2 bg-indigo-900/50 px-4 py-2 rounded-lg border border-indigo-800/50">
                <User className="w-5 h-5 text-green-400" /> By {course.instructor?.name || "Expert Instructor"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Arena */}
      <div className="max-w-7xl mx-auto px-6 mt-8 grid lg:grid-cols-3 gap-10">
        
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Custom Tabs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24 z-30">
            <div className="flex border-b border-gray-100">
              {['overview', 'syllabus', 'instructor'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-4 text-center font-bold text-sm uppercase tracking-wider transition-colors ${
                    activeTab === tab 
                    ? "text-blue-600 bg-blue-50/50 border-b-2 border-blue-600" 
                    : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 min-h-[400px]">
            {activeTab === 'overview' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">About This Course</h2>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">{course.description}</p>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {[
                    "Build production-ready applications",
                    "Master modern architecture patterns",
                    "Deploy scalable APIs to the cloud",
                    "Secure applications with JWT & OAuth",
                    "Write robust automated tests",
                    "Implement complex database queries"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 shrink-0 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start">
                  <Shield className="w-8 h-8 text-blue-600 mr-4 shrink-0" />
                  <div>
                    <h4 className="font-bold text-blue-900 text-lg mb-2">Prerequisites</h4>
                    <p className="text-blue-800">{course.prerequisites}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'syllabus' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <FileText className="w-6 h-6 mr-3 text-blue-600" /> Course Syllabus
                </h2>
                <div className="space-y-4">
                  {course.syllabus?.map((module, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden group">
                      <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-b border-gray-200">
                        <h4 className="font-bold text-gray-900 flex items-center">
                          <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mr-3 text-sm">{idx + 1}</span>
                          {module.title}
                        </h4>
                      </div>
                      <div className="px-6 py-5 bg-white">
                        <p className="text-gray-600 leading-relaxed">{module.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'instructor' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Meet Your Instructor</h2>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <img src={course.instructor?.photo || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"} 
                       alt="Instructor" className="w-32 h-32 rounded-2xl object-cover shadow-lg border-4 border-white" />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{course.instructor?.name || "Expert Instructor"}</h3>
                    <p className="text-blue-600 font-medium mb-4">{course.instructor?.experience || "10+ Years Experience"}</p>
                    <p className="text-gray-600 leading-relaxed max-w-2xl mb-6">
                      {course.instructor?.bio || "A passionate educator dedicated to helping students master the art of software engineering. Has taught over 10,000 students worldwide and contributed to numerous open-source libraries."}
                    </p>
                    {course.instructor?.certifications && (
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Certifications & Awards</h4>
                        <div className="flex flex-wrap gap-2">
                          {course.instructor.certifications.map((cert, idx) => (
                            <span key={idx} className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full border border-gray-200">
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Booking & Action Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sticky top-24 -mt-24 z-20">
            {/* Promo Video Placeholder */}
            <div className="relative rounded-2xl overflow-hidden mb-6 group cursor-pointer aspect-video bg-gray-900">
              <img src={course.image} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <PlayCircle className="w-10 h-10 text-white fill-current" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur text-white text-xs font-bold px-2 py-1 rounded">
                Preview Course
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-end justify-between mb-2">
                <span className="text-4xl font-black text-gray-900">Rs.{course.fee}</span>
                <span className="text-gray-500 line-through font-medium text-lg">Rs.{Math.floor(course.fee * 1.25)}</span>
              </div>
              <div className="flex items-center text-sm font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg w-fit">
                <Clock className="w-4 h-4 mr-1.5" /> 20% Discount Active
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <button onClick={handleEnrollment} disabled={isProcessing} className="w-full flex justify-center items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/30 transform hover:-translate-y-1 disabled:opacity-75 disabled:hover:translate-y-0">
                {isProcessing ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing...</>
                ) : (
                  <>Enroll with eSewa <ChevronRight className="w-5 h-5 ml-2" /></>
                )}
              </button>
              <Link to="/demo-classes" className="w-full flex justify-center items-center bg-white text-blue-600 hover:bg-gray-50 border-2 border-blue-600 font-bold py-3.5 rounded-xl transition-colors">
                <Calendar className="w-5 h-5 mr-2" /> Book a Demo Class
              </Link>
            </div>

            <div className="space-y-4 border-t border-gray-100 pt-6">
              <h4 className="font-bold text-gray-900">This course includes:</h4>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-600"><PlayCircle className="w-4 h-4 mr-3 text-blue-500" /> 120 hours on-demand video</li>
                <li className="flex items-center text-gray-600"><FileText className="w-4 h-4 mr-3 text-blue-500" /> 50+ Real-world projects</li>
                <li className="flex items-center text-gray-600"><CheckCircle className="w-4 h-4 mr-3 text-blue-500" /> Certificate of completion</li>
                <li className="flex items-center text-gray-600"><CreditCard className="w-4 h-4 mr-3 text-blue-500" /> Lifetime access</li>
              </ul>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center gap-4">
               {/* Trust badges */}
               {['Visa', 'Mastercard', 'PayPal', 'Stripe'].map(method => (
                 <div key={method} className="text-xs font-bold text-gray-400 uppercase tracking-wider">{method}</div>
               ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CourseDetails;
