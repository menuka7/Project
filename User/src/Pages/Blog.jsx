import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Search, ChevronRight } from 'lucide-react';

function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Web Development', 'Data Science', 'Career Advice', 'Technology Trends'];

  const blogPosts = [
    {
      id: 1,
      title: "The Future of React: What to Expect in 2024",
      excerpt: "Deep dive into the upcoming features of React including Server Components, Actions, and improved concurrent rendering.",
      category: "Web Development",
      author: "Marcus Johnson",
      date: "Oct 15, 2023",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Mastering Python for Data Analysis",
      excerpt: "A comprehensive guide to using Pandas, NumPy, and Matplotlib to extract meaningful insights from large datasets.",
      category: "Data Science",
      author: "Dr. Sarah Chen",
      date: "Oct 12, 2023",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "How to Ace Your Technical Interview",
      excerpt: "Top recruiters from FAANG companies share their exact grading rubrics and what they look for in successful candidates.",
      category: "Career Advice",
      author: "Priya Patel",
      date: "Oct 08, 2023",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      title: "Understanding Micro Frontend Architecture",
      excerpt: "Why large organizations are shifting away from monolithic frontends and how you can implement module federation.",
      category: "Web Development",
      author: "Alex Wright",
      date: "Oct 05, 2023",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 5,
      title: "Rise of Generative AI in Software Engineering",
      excerpt: "How tools like GitHub Copilot and ChatGPT are changing the way developers write, test, and debug code daily.",
      category: "Technology Trends",
      author: "Marcus Johnson",
      date: "Oct 01, 2023",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      title: "Building an Impressive Developer Portfolio",
      excerpt: "Stop building generic to-do apps. Here are 5 unique project ideas that will make recruiters stop and take notice.",
      category: "Career Advice",
      author: "Priya Patel",
      date: "Sep 28, 2023",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="bg-gray-50 min-h-screen pt-28 pb-20">
      
      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">Insights Hub</h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
            Discover the latest trends in technology, expert tutorials, and career advice from our industry professionals.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-4 gap-10">
        
        {/* Left Sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-32">
            
            <div className="mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-sm"
                />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Categories</h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left py-2 px-3 rounded-lg text-sm transition-colors flex justify-between items-center group ${
                        activeCategory === category 
                        ? 'bg-blue-50 text-blue-700 font-bold' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600 font-medium'
                      }`}
                    >
                      {category}
                      <ChevronRight className={`w-4 h-4 transition-transform ${activeCategory === category ? 'opacity-100 translate-x-0 text-blue-600' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl p-5 text-white text-center">
                <h4 className="font-bold text-lg mb-2">Join our Newsletter</h4>
                <p className="text-blue-100 text-xs mb-4">Get weekly insights delivered straight to your inbox.</p>
                <input type="email" placeholder="Your email address" className="w-full px-3 py-2 rounded-lg text-gray-900 text-sm mb-3 outline-none" />
                <button className="w-full bg-white text-blue-700 font-bold py-2 rounded-lg text-sm hover:bg-blue-50 transition-colors">Subscribe</button>
              </div>
            </div>

          </div>
        </aside>

        {/* Blog Grid */}
        <div className="lg:col-span-3">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col group cursor-pointer">
                <div className="relative h-60 overflow-hidden bg-gray-200">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur font-bold px-3 py-1.5 rounded-lg text-xs text-blue-700 shadow-sm uppercase tracking-wide">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between text-xs text-gray-500 font-medium mb-4">
                    <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5" /> {post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center text-sm font-semibold text-gray-900">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2 text-blue-700">
                        <User className="w-4 h-4" />
                      </div>
                      {post.author}
                    </div>
                    <span className="flex items-center text-blue-600 font-bold text-sm group-hover:underline">
                      Read <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center flex justify-center">
            <button className="bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-600 hover:text-blue-600 font-bold py-3 px-8 rounded-xl transition-colors">
              Load More Articles
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Blog;
