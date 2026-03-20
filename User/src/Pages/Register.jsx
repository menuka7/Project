import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, ChevronRight, CheckCircle, Shield } from "lucide-react";

function Register() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = (e) => {
    e.preventDefault();
    setError("");
    // Basic validation before payment step
    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill in all account details.");
      return;
    }
    setStep(2);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role
        }),
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || "Registration failed");

      setStep(2); // Success step
      
      // Auto redirect to login after success
      setTimeout(() => {
        navigate("/login");
      }, 3000);

    } catch (err) {
      setError(err.message);
      setStep(1); // Go back to fix details
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-28 pb-20 px-6">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Sidebar - Progress */}
        <div className="bg-blue-900 p-10 text-white md:w-1/3 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-8">Join the Platform</h2>
            
            <div className="space-y-6">
              <div className={`flex items-center ${step >= 1 ? 'text-white' : 'text-blue-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 font-bold ${step >= 1 ? 'bg-blue-500' : 'bg-blue-800'}`}>1</div>
                <span className="font-semibold">Account Setup</span>
              </div>
              
              <div className="w-0.5 h-8 bg-blue-800 ml-4 -my-4"></div>
              
              <div className={`flex items-center ${step === 2 ? 'text-white' : 'text-blue-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 font-bold ${step === 2 ? 'bg-green-500' : 'bg-blue-800'}`}>2</div>
                <span className="font-semibold">Completion</span>
              </div>
            </div>
          </div>
          
          <div className="mt-12">
            <div className="flex items-center text-blue-200 text-sm">
              <Shield className="w-5 h-5 mr-2" />
              Secure 256-bit SSL encryption
            </div>
          </div>
        </div>

        {/* Right Content - Forms */}
        <div className="p-8 md:p-12 w-full md:w-2/3">
          
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium border border-red-100 mb-6 flex items-center">
              <div className="w-2 h-2 rounded-full bg-red-600 mr-2 shrink-0"></div>
              {error}
            </div>
          )}

          {/* STEP 1: Account Details */}
          {step === 1 && (
            <form onSubmit={nextStep} className="animate-fade-in space-y-5">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Create your account</h3>
                <p className="text-gray-500">Start learning today by registering below.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder=""
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder=""
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Create a strong password"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">I am registering as a:</label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`border rounded-xl p-4 cursor-pointer transition-all ${formData.role === 'student' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white hover:border-blue-300'}`}>
                    <input type="radio" name="role" value="student" checked={formData.role === 'student'} onChange={handleChange} className="hidden" />
                    <div className="font-bold text-gray-900 text-center">Student</div>
                  </label>
                  <label className={`border rounded-xl p-4 cursor-pointer transition-all ${formData.role === 'instructor' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white hover:border-blue-300'}`}>
                    <input type="radio" name="role" value="instructor" checked={formData.role === 'instructor'} onChange={handleChange} className="hidden" />
                    <div className="font-bold text-gray-900 text-center">Instructor</div>
                  </label>
                </div>
              </div>

              <div className="pt-4 mt-8 border-t border-gray-100 flex items-center justify-between">
                <Link to="/login" className="text-gray-500 font-medium hover:text-gray-800 text-sm">Already have an account?</Link>
                <button type="button" onClick={handleRegister} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all flex items-center">
                  Create Account <ChevronRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </form>
          )}



          {/* STEP 2: Success */}
          {step === 2 && (
            <div className="animate-fade-in text-center py-10">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Registration Complete!</h3>
              <p className="text-gray-600 mb-8 max-w-sm mx-auto">
                Your payment was successful and your account has been created. You will be redirected to the login page momentarily.
              </p>
              <div className="animate-pulse flex items-center justify-center text-blue-600 font-medium">
                Redirecting you...
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Register;
