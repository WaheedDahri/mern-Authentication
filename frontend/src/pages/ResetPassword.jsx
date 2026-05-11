// import React from 'react';

// const ResetPassword = () => {
//   return (
//     <div>
//       <h1>ResetPassword</h1>
//     </div>
//   );
// }

// export default ResetPassword;

// import React, { useState, useContext } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AppContext } from "../context/AppContext";
// import { toast } from "react-toastify";

// const ResetPassword = () => {
//   const { backendUrl } = useContext(AppContext);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const email = location.state?.email || "";
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");


//   const resetPasswordHandler = async (e) => {
//     e.preventDefault();
//     if (password !== confirmPassword) return toast.error("Passwords do not match");

//     try {
//       const { data } = await axios.post(backendUrl + "/api/auth/reset-password", { email, newPassword:password });

//       if (data.success) {
//         toast.success("Password Reset Successfully!");
//         navigate("/login");
//       } else {
//         toast.error(data.message || "Failed to reset password");
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.response?.data?.message || "Server error");
//     }
//   };

  // return (
  //   <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400">
  //     <div className="bg-slate-900 p-10 rounded-2xl shadow-lg w-full sm:w-96 text-white">
  //       <h2 className="text-3xl font-bold text-center mb-2">Reset Password</h2>

  //       <form onSubmit={resetPasswordHandler} className="space-y-4">
  //         <input type="password" placeholder="New Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-2.5 rounded-full bg-[#333A5C] outline-none" />
  //         <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full px-5 py-2.5 rounded-full bg-[#333A5C] outline-none" />

  //         <button type="submit" className="w-full py-2.5 rounded-full bg-green-600 hover:bg-green-700 transition font-semibold">
  //           Reset Password
  //         </button>
  //       </form>
  //     </div>
  //   </div>
  // );
// };

// export default ResetPassword;




import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { backendUrl } = useContext(AppContext);

  const email = location.state?.email; // make sure this is coming from OTP page
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email) return toast.error("Email not found");
    if (!newPassword || !confirmPassword) return toast.error("Please fill all fields");
    if (newPassword !== confirmPassword) return toast.error("Passwords do not match");

    try {
      setLoading(true);
      console.log("Request data:", { email, newPassword, confirmPassword });

      const { data } = await axios.post(`${backendUrl}/api/auth/reset-password`, {
        email,
        newPassword,
        confirmPassword,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/");
      } else {
        toast.error(data.message || "Error resetting password");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400">
   <div className="bg-slate-900 p-15 rounded-2xl shadow-lg w-full sm:w-96 text-white">
     <h2 className="text-3xl font-bold text-center mb-4">Reset Password</h2>
    <form className="space-y-4" onSubmit={submitHandler} >
      <input
      className="w-full px-5 py-2.5 rounded-full bg-[#333A5C] outline-none"
        type="password"
        placeholder="New Password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <input
      className="w-full px-5 py-2.5 rounded-full bg-[#333A5C] outline-none"
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <button type="submit" disabled={loading}  className="w-full py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold">
        {loading ? "Resetting..." : "Reset Password"}
      </button>
    </form>
    </div></div>
  );
};

export default ResetPassword;