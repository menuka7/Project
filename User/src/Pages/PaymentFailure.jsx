import React from "react";
import { Link } from "react-router-dom";
import { XCircle, ArrowLeft } from "lucide-react";

const PaymentFailure = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-20 px-6 font-sans">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 max-w-lg w-full text-center animate-fade-in">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 mx-auto">
          <XCircle className="w-12 h-12 text-red-600" />
        </div>
        
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Failed</h2>
        
        <p className="text-gray-600 mb-8 text-lg">
          Unfortunately, your payment could not be processed. Your account has not been charged, and your enrollment is pending.
        </p>
        
        <div className="space-y-4">
          <Link
            to="/courses"
            className="w-full flex justify-center items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg"
          >
            <ArrowLeft className="w-5 h-5 mr-2" /> Try Again
          </Link>
          
          <Link
            to="/contact"
            className="w-full flex justify-center items-center bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold py-3.5 rounded-xl transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;
