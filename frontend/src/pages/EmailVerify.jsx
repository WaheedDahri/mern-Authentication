// import React from "react";

// const EmailVerify = () => {
//   return (
//     <div>
//       <h1>EmailVerify Page</h1>
//     </div>
//   );
// };

// export default EmailVerify;

import React, { useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const EmailVerify = () => {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyOtpHandler = async (e) => {
    e.preventDefault();
    if (!otp) return toast.error("Please enter OTP");

    try {
      setLoading(true);
      const { data } = await axios.post(backendUrl + "/api/auth/verify-reset-otp", { email, otp });

      if (data.success) {
        toast.success("OTP Verified!");
        navigate("/reset-password", { state: { email } });
      } else {
        toast.error(data.message || "Invalid OTP");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Error verifying OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400">
      <div className="bg-slate-900 p-10 rounded-2xl shadow-lg w-full sm:w-96 text-white">
        <h2 className="text-3xl font-bold text-center mb-2">Verify OTP</h2>
        <p className="text-center text-gray-300 mb-6">Enter the OTP sent to <strong>{email}</strong></p>

        <form onSubmit={verifyOtpHandler} className="space-y-4">
          <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
            <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} className="bg-transparent outline-none w-full text-center tracking-widest" />
          </div>

          <button type="submit" disabled={loading} className="w-full py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold disabled:opacity-50">
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <p onClick={() => navigate("/login")} className="text-center text-sm text-blue-400 cursor-pointer mt-4">Back to Login</p>
      </div>
    </div>
  );
};

export default EmailVerify;