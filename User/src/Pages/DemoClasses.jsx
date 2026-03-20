import React, { useState } from "react";
import { Calendar, Clock, Video, CheckCircle, ChevronRight, ChevronLeft, User, Mail, Phone, BookOpen } from "lucide-react";

const DemoClasses = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = ["10:00 AM", "11:30 AM", "01:00 PM", "03:30 PM", "05:00 PM"];
  
  // Simple generating of next 7 days for the demo calendar
  const next7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      date: d,
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' })
    };
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 pt-28 pb-20 flex items-center justify-center px-6">
        <div className="bg-white max-w-lg w-full rounded-3xl shadow-xl p-10 text-center border border-gray-100 animate-fade-in">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">You're Booked!</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Your demo class for <strong className="text-gray-900">Full-Stack Development</strong> is confirmed on <strong className="text-gray-900">{selectedDate?.month} {selectedDate?.dayNumber} at {selectedTime}</strong>.
          </p>
          <div className="bg-blue-50 p-6 rounded-2xl mb-8 flex items-center justify-center gap-3 text-blue-800 font-medium">
            <Video className="w-5 h-5" /> Zoom Link sent to your email
          </div>
          <button onClick={() => window.location.href="/"} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl w-full">
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20">
      
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Experience Our Teaching Methodology</h1>
          <p className="text-blue-100 text-lg md:text-xl">
            Not sure which course is right for you? Book a free 45-minute interactive 1-on-1 demo session with our expert instructors.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          
          {/* Left Column - Booking Selection */}
          <div className="p-8 md:p-10 flex-1 border-r border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <Calendar className="w-6 h-6 mr-3 text-blue-600" /> Select Date & Time
            </h3>
            
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-gray-700">Available Days</span>
                <div className="flex gap-2">
                  <button className="p-1 rounded bg-gray-100 text-gray-500 hover:text-gray-800"><ChevronLeft className="w-5 h-5" /></button>
                  <button className="p-1 rounded bg-gray-100 text-gray-500 hover:text-gray-800"><ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
              
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                {next7Days.map((dateObj, i) => (
                  <button 
                    key={i}
                    onClick={() => setSelectedDate(dateObj)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                      selectedDate?.dayNumber === dateObj.dayNumber 
                      ? "border-blue-600 bg-blue-50 text-blue-700" 
                      : "border-gray-100 bg-white hover:border-gray-300 text-gray-600"
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase">{dateObj.dayName}</span>
                    <span className="text-2xl font-black my-1">{dateObj.dayNumber}</span>
                    <span className="text-xs font-medium">{dateObj.month}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={`transition-all duration-500 ${selectedDate ? 'opacity-100 scale-100' : 'opacity-50 pointer-events-none'}`}>
              <h4 className="font-semibold text-gray-700 mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-500" /> Available Time Slots
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {timeSlots.map((time, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-xl border-2 font-bold transition-all ${
                      selectedTime === time
                      ? "border-green-500 bg-green-50 text-green-700 shadow-md shadow-green-500/20"
                      : "border-gray-100 bg-white hover:border-blue-200 text-gray-700 hover:text-blue-700"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - User Details Form */}
          <div className="p-8 md:p-10 w-full md:w-2/5 bg-gray-50/50">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Your Details</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Selected Course</label>
                <div className="relative">
                  <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select required className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors">
                    <option value="">Choose a course...</option>
                    <option value="fsd">Full-Stack Development</option>
                    <option value="python">Python Data Science</option>
                    <option value="uiux">UI/UX Design Masterclass</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="text" required placeholder="John Doe" className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="email" required placeholder="john@example.com" className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="tel" required placeholder="+1 (555) 000-0000" className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={!selectedDate || !selectedTime}
                className={`w-full font-bold py-4 rounded-xl transition-all shadow-lg mt-8 ${
                  (!selectedDate || !selectedTime) 
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                  : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-blue-600/30 transform hover:-translate-y-1"
                }`}
              >
                Confirm Booking
              </button>
              
              {(!selectedDate || !selectedTime) && (
                <p className="text-xs text-center text-gray-500 mt-2">Please select a date and time to continue.</p>
              )}
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DemoClasses;
