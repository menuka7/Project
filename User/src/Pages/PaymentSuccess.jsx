import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle, ArrowRight, Loader2 } from "lucide-react";

const PaymentSuccess = () => {
  const [status, setStatus] = useState("verifying");
  const [errorMessage, setErrorMessage] = useState("");
  const location = useLocation();

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const queryParams = new URLSearchParams(location.search);
        const encodedData = queryParams.get("data");

        if (!encodedData) {
          setStatus("failed");
          setErrorMessage("No payment data found in URL.");
          return;
        }

        const res = await fetch("http://localhost:5000/api/payment/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ data: encodedData }),
        });

        const result = await res.json();

        if (res.ok) {
          setStatus("success");
        } else {
          setStatus("failed");
          setErrorMessage(result.message || "Payment verification failed.");
        }
      } catch (err) {
        setStatus("failed");
        setErrorMessage("Network error during verification.");
      }
    };

    verifyPayment();
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-20 px-6 font-sans">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 max-w-lg w-full text-center">
        {status === "verifying" && (
          <div className="flex flex-col items-center">
            <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Verifying Payment</h2>
            <p className="text-gray-500">Please wait while we confirm your payment with eSewa.</p>
          </div>
        )}

        {status === "success" && (
          <div className="animate-fade-in flex flex-col items-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Successful!</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Thank you for enrolling. You now have full access to the course content on your dashboard.
            </p>
            <Link
              to="/student-dashboard"
              className="w-full flex justify-center items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/30 transform hover:-translate-y-1"
            >
              Go to Dashboard <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        )}

        {status === "failed" && (
          <div className="animate-fade-in flex flex-col items-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 text-red-600 text-4xl font-bold">
              !
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Verification Failed</h2>
            <p className="text-red-500 mb-8">{errorMessage}</p>
            <Link
              to="/courses"
              className="w-full flex justify-center items-center bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg"
            >
              Return to Courses
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;
