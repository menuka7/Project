import React from 'react';
import { Users, Award, BookOpen, Target, Briefcase, GraduationCap } from 'lucide-react';

function About() {
  const stats = [
    { id: 1, name: 'Active Students', value: '15,000+', icon: Users },
    { id: 2, name: 'Expert Instructors', value: '120+', icon: Briefcase },
    { id: 3, name: 'Courses Available', value: '85+', icon: BookOpen },
    { id: 4, name: 'Hiring Partners', value: '250+', icon: Award },
  ];

  const team = [
    { name: 'Dr. Sarah Chen', role: 'Head of Data Science', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
    { name: 'Marcus Johnson', role: 'Lead Architect', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
    { name: 'Priya Patel', role: 'UX Design Director', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="bg-white min-h-screen pt-28 pb-20">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden mb-20 bg-blue-900 text-white py-20 px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000" 
            alt="Students collaborating" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-indigo-900/80"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Empowering the Next Generation of Tech Leaders</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            We bridge the gap between academic learning and industry demands through comprehensive, practical, and mentor-led IT training programs.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Mission & Vision Matrix */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              To democratize access to high-quality technology education and create clear pathways for individuals to launch and accelerate their careers in the global tech ecosystem.
            </p>
            <ul className="space-y-3">
              {['Industry-aligned curriculum', 'Hands-on project experience', 'Expert mentorship'].map((item, i) => (
                <li key={i} className="flex items-center text-gray-700 font-medium">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-3"></div> {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
              <GraduationCap className="w-8 h-8 text-indigo-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              To be the world's most trusted partner in technological skill development, recognized for producing graduates who consistently drive innovation in top-tier organizations.
            </p>
            <ul className="space-y-3">
              {['Global recognition', 'Lifelong learning community', 'Continuous innovation'].map((item, i) => (
                <li key={i} className="flex items-center text-gray-700 font-medium">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mr-3"></div> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact in Numbers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We measure our success by the success of our students. Here's what we've achieved together over the last five years.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.id} className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
                <stat.icon className="w-10 h-10 mx-auto text-blue-600 mb-4" />
                <div className="text-4xl font-extrabold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-500 font-medium uppercase tracking-wide text-sm">{stat.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Learn from the Best</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Our curriculum is designed and taught by industry practitioners who bring real-world experience from top technology companies directly to your classroom.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-3xl mb-6 aspect-[4/5] bg-gray-100">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{member.name}</h3>
                  <p className="text-gray-500 font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;
