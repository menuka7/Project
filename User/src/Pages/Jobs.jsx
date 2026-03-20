import React, { useState } from "react";
import { Search, MapPin, Briefcase, DollarSign, Clock, ChevronRight, CheckCircle, X } from "lucide-react";

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Internship"];

  const jobsList = [
    {
      id: 1,
      title: "Senior React Developer",
      company: "TechNova Solutions",
      location: "San Francisco, CA (Remote)",
      type: "Full-time",
      salary: "$120k - $150k",
      posted: "2 days ago",
      logo: "https://ui-avatars.com/api/?name=TechNova&background=0D8ABC&color=fff",
      description: "We are looking for an experienced React developer to lead our frontend team. You will be responsible for architecting scalable UI components and mentoring junior developers.",
      requirements: ["5+ years React experience", "Strong TypeScript skills", "Experience with state management (Redux/Zustand)", "Understanding of Webpack/Vite"]
    },
    {
      id: 2,
      title: "Junior Backend Engineer (Node.js)",
      company: "CloudData Inc.",
      location: "New York, NY",
      type: "Full-time",
      salary: "$80k - $100k",
      posted: "1 week ago",
      logo: "https://ui-avatars.com/api/?name=CloudData&background=E53935&color=fff",
      description: "Join our expanding backend team to build robust APIs and microservices handling millions of requests daily.",
      requirements: ["1-2 years Node.js experience", "Familiarity with Express and MongoDB", "Understanding of RESTful API design"]
    },
    {
      id: 3,
      title: "UI/UX Designer Intern",
      company: "CreativeFlow Studio",
      location: "Remote",
      type: "Internship",
      salary: "$25/hr",
      posted: "3 days ago",
      logo: "https://ui-avatars.com/api/?name=CreativeFlow&background=8E24AA&color=fff",
      description: "Exciting opportunity for a design student or bootcamp grad to work on real-world client projects under the guidance of senior designers.",
      requirements: ["Portfolio demonstrating clean UI", "Proficiency in Figma", "Basic understanding of HTML/CSS is a plus"]
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "SecureNet Systems",
      location: "Austin, TX (Hybrid)",
      type: "Contract",
      salary: "$80 - $100/hr",
      posted: "Just now",
      logo: "https://ui-avatars.com/api/?name=SecureNet&background=43A047&color=fff",
      description: "Seeking a DevOps specialist for a 6-month contract to migrate our legacy infrastructure to AWS and set up CI/CD pipelines.",
      requirements: ["AWS Certification", "Docker & Kubernetes expertise", "Terraform experience", "Strong bash/python scripting"]
    }
  ];

  const filteredJobs = jobsList.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "All" || job.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleApply = (e) => {
    e.preventDefault();
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setIsApplied(true);
      setTimeout(() => {
        setIsApplied(false);
        setSelectedJob(null);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-28 pb-20">
      
      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Launch Your IT Career</h1>
          <p className="text-blue-100 text-lg md:text-xl mb-8">
            Exclusive job opportunities from our trusted hiring partners, specifically curated for our students and alumni.
          </p>
          
          {/* Main Search Bar */}
          <div className="bg-white p-2 rounded-2xl md:rounded-full shadow-lg flex flex-col md:flex-row max-w-3xl mx-auto">
            <div className="flex-1 flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-gray-200">
              <Search className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
              <input 
                type="text" 
                placeholder="Job title, keywords, or company..." 
                className="w-full bg-transparent border-none focus:outline-none text-gray-900"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex-1 flex items-center px-4 py-2">
              <MapPin className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
              <input 
                type="text" 
                placeholder="City, state, or 'Remote'" 
                className="w-full bg-transparent border-none focus:outline-none text-gray-900"
              />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 md:py-2 px-8 rounded-xl md:rounded-full mt-2 md:mt-0 transition-colors w-full md:w-auto">
              Find Jobs
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sticky top-28">
            <h3 className="font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Job Type</h3>
            <div className="space-y-3">
              {jobTypes.map(type => (
                <label key={type} className="flex items-center cursor-pointer group">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 transition-colors ${selectedType === type ? 'bg-blue-600 border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
                    {selectedType === type && <CheckCircle className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`text-sm ${selectedType === type ? 'font-bold text-gray-900' : 'text-gray-600 group-hover:text-gray-900'}`}>{type}</span>
                </label>
              ))}
            </div>

            <h3 className="font-bold text-gray-900 mt-8 mb-4 pb-2 border-b border-gray-100">Experience Level</h3>
            <div className="space-y-3 relative opacity-60">
               {/* Decorative/Disabled visual filters setup */}
              {['Entry Level', 'Mid Level', 'Senior Level', 'Executive'].map(level => (
                <label key={level} className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-blue-600 mr-3" />
                  <span className="text-sm text-gray-600">{level}</span>
                </label>
              ))}
              <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] flex items-center justify-center">
                 <span className="bg-gray-900 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">Coming soon</span>
              </div>
            </div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="lg:col-span-3">
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Found
            </h2>
            <select className="bg-white border border-gray-200 text-sm font-medium text-gray-700 py-2 px-4 rounded-xl focus:outline-none focus:border-blue-500 cursor-pointer">
              <option>Most Recent</option>
              <option>Highest Salary</option>
              <option>Most Relevant</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-gray-100">
                <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-500">Try adjusting your search criteria or filters to find more opportunities.</p>
              </div>
            ) : (
              filteredJobs.map(job => (
                <div 
                  key={job.id} 
                  className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                  onClick={() => setSelectedJob(job)}
                >
                  <img src={job.logo} alt={job.company} className="w-16 h-16 rounded-xl shrink-0" />
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-1 hover:text-blue-600 transition-colors line-clamp-1">{job.title}</h3>
                    <p className="text-blue-600 font-semibold text-sm mb-3">{job.company}</p>
                    
                    <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs font-medium text-gray-500 mb-4 sm:mb-0">
                      <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {job.location}</span>
                      <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1" /> {job.type}</span>
                      <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" /> {job.salary}</span>
                      <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {job.posted}</span>
                    </div>
                  </div>

                  <div className="w-full sm:w-auto mt-4 sm:mt-0 shrink-0">
                    <button 
                      className="w-full sm:w-auto bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-2.5 px-6 rounded-xl transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedJob(job);
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => !isApplying && !isApplied && setSelectedJob(null)}></div>
          
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 animate-fade-in flex flex-col">
            
            {isApplied ? (
              <div className="p-12 text-center my-auto">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Your profile and resume have been successfully sent to {selectedJob.company} for the {selectedJob.title} position. Good luck!
                </p>
                <button 
                  onClick={() => { setIsApplied(false); setSelectedJob(null); }}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-xl transition-colors"
                >
                  Return to Job Board
                </button>
              </div>
            ) : (
              <>
                {/* Modal Header */}
                <div className="p-6 sm:p-8 border-b border-gray-100 flex items-start justify-between bg-gray-50/50 sticky top-0 backdrop-blur-md">
                  <div className="flex gap-4 items-center">
                    <img src={selectedJob.logo} alt={selectedJob.company} className="w-16 h-16 rounded-xl" />
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight mb-1">{selectedJob.title}</h2>
                      <p className="text-blue-600 font-bold">{selectedJob.company}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedJob(null)}
                    className="p-2 hover:bg-gray-200 rounded-full transition-colors shrink-0"
                    disabled={isApplying}
                  >
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8 flex-1">
                  <div className="flex flex-wrap gap-3 mb-8">
                    <span className="bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-lg text-sm">{selectedJob.type}</span>
                    <span className="bg-green-50 text-green-700 font-semibold px-3 py-1 rounded-lg text-sm">{selectedJob.salary}</span>
                    <span className="bg-purple-50 text-purple-700 font-semibold px-3 py-1 rounded-lg text-sm">{selectedJob.location}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">About the Role</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">{selectedJob.description}</p>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">Requirements</h3>
                  <ul className="list-disc list-inside space-y-2 mb-8 text-gray-600">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>

                  {/* Application Form Mockup */}
                  <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Fast Apply with Student Profile</h3>
                    <p className="text-sm text-gray-500 mb-6">Your name, email, and course progress will be automatically attached to this application.</p>
                    
                    <form onSubmit={handleApply} className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Resume link or Portfolio URL</label>
                        <input type="url" required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" placeholder="https://..." disabled={isApplying} />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Why are you a good fit? (Optional)</label>
                        <textarea rows="3" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors resize-none" placeholder="I am highly motivated and..." disabled={isApplying}></textarea>
                      </div>
                      <button 
                        type="submit" 
                        disabled={isApplying}
                        className={`w-full text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center ${isApplying ? 'bg-blue-400 cursor-wait' : 'bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5'}`}
                      >
                        {isApplying ? 'Submitting Application...' : 'Submit Complete Application'}
                        {!isApplying && <ChevronRight className="w-5 h-5 ml-1" />}
                      </button>
                    </form>
                  </div>
                </div>
              </>
            )}
            
          </div>
        </div>
      )}

    </div>
  );
};

export default Jobs;
