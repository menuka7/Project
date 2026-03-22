import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Star, Clock, BookOpen, ChevronRight, SlidersHorizontal } from "lucide-react";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [sortBy, setSortBy] = useState("Popularity");


  const categories = ["All", "Programming", "Web Development", "Data Science & Analytics", "Graphic Design", "Other"];
  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  
  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => {
        setCourses(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Filter and Sort Logic
  let processedCourses = courses.filter((course) => {
    const matchesSearch = course.title?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesLevel = selectedLevel === "All" || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  if (sortBy === "Price (Low to High)") {
    processedCourses.sort((a, b) => a.fee - b.fee);
  } else if (sortBy === "Price (High to Low)") {
    processedCourses.sort((a, b) => b.fee - a.fee);
  } else if (sortBy === "Rating") {
    processedCourses.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-28 pb-20">
      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">Explore Our Programs</h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
            Discover a wide range of industry-leading courses designed to help you master new skills and advance your career.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 flex flex-col lg:flex-row gap-10">
        
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-1/4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-32">
            <div className="flex items-center gap-2 mb-6 text-gray-800 font-bold text-xl border-b pb-4">
              <SlidersHorizontal className="w-5 h-5 text-blue-600" /> Filters
            </div>
            
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-sm"
                />
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category" 
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                    />
                    <span className="ml-3 text-sm text-gray-600 group-hover:text-blue-600 transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Skill Level</h3>
              <div className="space-y-2">
                {levels.map(level => (
                  <label key={level} className="flex items-center cursor-pointer group">
                    <input 
                      type="radio" 
                      name="level" 
                      checked={selectedLevel === level}
                      onChange={() => setSelectedLevel(level)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                    />
                    <span className="ml-3 text-sm text-gray-600 group-hover:text-blue-600 transition-colors">{level}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Course Grid & Sorting */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-gray-600 font-medium mb-4 sm:mb-0">
              Showing <span className="font-bold text-gray-900">{processedCourses.length}</span> courses
            </p>
            <div className="flex items-center gap-3">
              <label className="text-sm font-semibold text-gray-700">Sort by:</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 border border-gray-200 text-sm text-gray-700 rounded-lg px-4 py-2 outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="Popularity">Popularity</option>
                <option value="Rating">Highest Rated</option>
                <option value="Price (Low to High)">Price: Low to High</option>
                <option value="Price (High to Low)">Price: High to Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : processedCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {processedCourses.map((course) => (
                <div key={course._id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col group">
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    <img 
                      src={course.image && course.image !== "default-course.jpg" ? course.image : "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"} 
                      alt={course.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur font-bold px-3 py-1 rounded-lg text-sm text-blue-900 shadow-sm">
                      Rs.{course.fee}
                    </div>
                  </div>
                  
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                        {course.category}
                      </span>
                      <div className="flex items-center">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                        <span className="text-sm font-bold ml-1 text-gray-700">{course.rating || "4.5"}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2" title={course.title}>{course.title}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.description}</p>
                    
                    <div className="mt-auto pt-4 border-t border-gray-100 grid grid-cols-2 gap-2 mb-4">
                      <div className="flex items-center text-xs text-gray-500 font-medium">
                        <Clock className="w-4 h-4 mr-1.5 text-gray-400" /> {course.duration}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 font-medium">
                        <BookOpen className="w-4 h-4 mr-1.5 text-gray-400" /> {course.level}
                      </div>
                    </div>

                    <Link to={`/course-details/${course._id}`} className="w-full flex items-center justify-center bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white font-semibold py-2.5 rounded-xl transition-colors duration-300">
                      View Details <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center col-span-full">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your filters or search term to find what you're looking for.</p>
              <button 
                onClick={() => { setSearchTerm(""); setSelectedCategory("All"); setSelectedLevel("All"); }}
                className="mt-6 text-blue-600 font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Courses;