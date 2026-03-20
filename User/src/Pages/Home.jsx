import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Monitor, Code, Layout, TrendingUp, Users, Award, BookOpen, Star, ArrowRight, CheckCircle,Briefcase} from "lucide-react";

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Master Full Stack Web Development",
      subtitle: "Build modern, responsive applications from scratch.",
      tag: "10% off for January batch!",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072",
      color: "from-blue-900 to-indigo-900"
    },
    {
      title: "Launch Your Data Science Career",
      subtitle: "Learn Python, ML, and Data Analytics.",
      tag: "New Python Course Launched",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070",
      color: "from-indigo-900 to-purple-900"
    },
    {
      title: "Become a UI/UX Design Expert",
      subtitle: "Create stunning digital experiences that users love.",
      tag: "Limited Seats Available",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=2000",
      color: "from-purple-900 to-pink-900"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="font-sans bg-gray-50 min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] overflow-hidden group">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image with Overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-r ${slide.color} mix-blend-multiply opacity-90`}
            ></div>
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover -z-10 animate-pulse-slow"
            />
            
            {/* Content */}
            <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-start z-20">
              <span className="inline-block px-4 py-1 mb-6 text-sm font-semibold text-white bg-white/20 backdrop-blur-md rounded-full border border-white/30 slide-up">
                {slide.tag}
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-xl slide-up-delay-1 max-w-3xl">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl slide-up-delay-2 drop-shadow-md">
                {slide.subtitle}
              </p>
              <div className="flex gap-4 slide-up-delay-3">
                <Link to="/register" className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold flex items-center transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transform hover:-translate-y-1">
                  Enroll Now <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link to="/courses" className="border border-white text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1">
                  View Courses
                </Link>
                <Link to="/demo-classes" className="border border-transparent text-white hover:text-cyan-300 px-6 py-4 rounded-xl font-bold transition-all underline decoration-2 underline-offset-4">
                  Schedule a Demo
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentSlide ? "w-10 bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Modern Search Wrapper */}
      <section className="relative z-40 -mt-10 px-6 max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-4 flex flex-col md:flex-row gap-4 border border-gray-100 backdrop-blur-xl bg-white/90">
          <div className="flex-1 flex items-center bg-gray-50 rounded-xl px-4 py-3 border border-gray-200 focus-within:border-blue-500 transition-colors">
            <Search className="text-gray-400 w-5 h-5 mr-3" />
            <input
              type="text"
              placeholder="Search by keywords (e.g., Python, UI/UX)..."
              className="bg-transparent w-full outline-none text-gray-700"
            />
          </div>
          <select className="bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors cursor-pointer min-w-[150px]">
            <option value="">Category</option>
            <option value="programming">Programming</option>
            <option value="design">Design</option>
            <option value="data">Data Science</option>
          </select>
          <select className="bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors cursor-pointer min-w-[150px]">
            <option value="">Skill Level</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-3 font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30">
            Search
          </button>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Elevate Your IT Career</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">Comprehensive learning ecosystem designed to transform beginners into industry-ready professionals.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-transform duration-300 group cursor-pointer">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-inner">
              <Monitor className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Expert IT Training</h3>
            <p className="text-gray-600 leading-relaxed mb-6">Master the latest technologies with our industry-vetted curriculum and hands-on projects designed by leading experts.</p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm font-medium text-gray-700"><CheckCircle className="w-4 h-4 text-green-500 mr-2" /> Live Interactive Classes</li>
              <li className="flex items-center text-sm font-medium text-gray-700"><CheckCircle className="w-4 h-4 text-green-500 mr-2" /> Real-world Projects</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-transform duration-300 group cursor-pointer">
            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 shadow-inner">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Certifications</h3>
            <p className="text-gray-600 leading-relaxed mb-6">Prepare effectively for globally recognized certifications from tech giants like Microsoft, Cisco, and AWS.</p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm font-medium text-gray-700"><CheckCircle className="w-4 h-4 text-green-500 mr-2" /> Exam Preparation Kits</li>
              <li className="flex items-center text-sm font-medium text-gray-700"><CheckCircle className="w-4 h-4 text-green-500 mr-2" /> Mock Assessments</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-transform duration-300 group cursor-pointer">
            <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 shadow-inner">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Corporate Workshops</h3>
            <p className="text-gray-600 leading-relaxed mb-6">Tailored intensive training programs for corporate teams aiming to upskill in emerging technologies.</p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm font-medium text-gray-700"><CheckCircle className="w-4 h-4 text-green-500 mr-2" /> Customized Curriculum</li>
              <li className="flex items-center text-sm font-medium text-gray-700"><CheckCircle className="w-4 h-4 text-green-500 mr-2" /> On-site & Remote</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Success Metrics / Stats */}
      <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-800 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-800 opacity-50 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-x divide-white/10">
            <div className="px-4">
              <div className="flex justify-center mb-4"><Users className="w-10 h-10 text-blue-300" /></div>
              <h3 className="text-5xl font-black mb-2 tracking-tight">5,000<span className="text-blue-400">+</span></h3>
              <p className="text-blue-100 text-lg font-medium tracking-wide uppercase">Students Trained</p>
            </div>
            <div className="px-4">
              <div className="flex justify-center mb-4"><TrendingUp className="w-10 h-10 text-green-300" /></div>
              <h3 className="text-5xl font-black mb-2 tracking-tight">95<span className="text-green-400">%</span></h3>
              <p className="text-blue-100 text-lg font-medium tracking-wide uppercase">Placement Rate</p>
            </div>
            <div className="px-4">
              <div className="flex justify-center mb-4"><BookOpen className="w-10 h-10 text-purple-300" /></div>
              <h3 className="text-5xl font-black mb-2 tracking-tight">40<span className="text-purple-400">+</span></h3>
              <p className="text-blue-100 text-lg font-medium tracking-wide uppercase">Expert Courses</p>
            </div>
            <div className="px-4">
              <div className="flex justify-center mb-4"><Briefcase className="w-10 h-10 text-orange-300" /></div>
              <h3 className="text-5xl font-black mb-2 tracking-tight">300<span className="text-orange-400">+</span></h3>
              <p className="text-blue-100 text-lg font-medium tracking-wide uppercase">Hiring Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-6">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Featured Courses</h2>
            <p className="text-gray-500">Kickstart your career with our top-rated programs.</p>
          </div>
          <Link to="/courses" className="text-blue-600 font-semibold flex items-center hover:text-blue-800 transition-colors">
            View All Courses <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { id: 1, title: "Advanced Full-Stack Development", category: "Web Development", duration: "12 Weeks", rating: 4.9, reviews: 124, img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800" },
            { id: 2, title: "Python for Data Science & ML", category: "Data Science", duration: "10 Weeks", rating: 4.8, reviews: 98, img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800" },
            { id: 3, title: "UI/UX Masterclass", category: "Design", duration: "8 Weeks", rating: 5.0, reviews: 156, img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800" }
          ].map(course => (
            <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur font-semibold px-3 py-1 rounded-full text-xs text-blue-800 shadow-sm">
                  {course.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-bold text-gray-900 ml-1">{course.rating}</span>
                  <span className="text-gray-500 text-sm ml-2">({course.reviews} reviews)</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
                <p className="text-gray-500 text-sm mb-6 flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-gray-400" /> Duration: {course.duration}
                </p>
                <div className="mt-auto">
                  <Link to={`/course-details`} className="block w-full text-center bg-gray-50 hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-100 font-semibold py-3 rounded-xl transition-colors duration-300">
                    Course Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 transform origin-top-right"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">Over 5,000 students have successfully transformed their careers.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative">
              <div className="text-6xl text-blue-100 absolute top-4 right-8 font-serif">"</div>
              <div className="flex items-center mb-6">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Sarah" className="w-14 h-14 rounded-full object-cover mr-4 ring-2 ring-blue-100" />
                <div>
                  <h4 className="font-bold text-gray-900">Sarah Jenkins</h4>
                  <p className="text-sm text-blue-600 font-medium">Software Engineer at TechCorp</p>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed relative z-10">"The Full Stack Development course completely changed my trajectory. The instructors were incredibly knowledgeable, and the hands-on projects gave me the portfolio I needed to land my first developer role within a month of graduating."</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative">
              <div className="text-6xl text-blue-100 absolute top-4 right-8 font-serif">"</div>
              <div className="flex items-center mb-6">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Michael" className="w-14 h-14 rounded-full object-cover mr-4 ring-2 ring-blue-100" />
                <div>
                  <h4 className="font-bold text-gray-900">Michael Chen</h4>
                  <p className="text-sm text-blue-600 font-medium">Data Analyst at DataSys</p>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed relative z-10">"I had no prior coding experience. The Python curriculum was perfectly structured to take me from absolute beginner to building complex predictive models. The dedicated placement assistance was just the cherry on top."</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
