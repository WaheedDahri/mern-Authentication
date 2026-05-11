// import React, { useContext, useState } from "react";
// import { assets } from "../assets/assets";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AppContext } from "../context/AppContext";
// import { toast } from "react-toastify";

// const Login = () => {

//   const navigate = useNavigate();
//   const { backendUrl } = useContext(AppContext);

//   const [state, setState] = useState("Sign Up");
//   const [showReset, setShowReset] = useState(false);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // ================= LOGIN / REGISTER =================
//   const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     try {

//       if (state === "Sign Up") {

//         const { data } = await axios.post(
//           backendUrl + "/api/auth/register",
//           {
//             name,
//             email,
//             password,
//           }
//         );

//         if (data.success) {
//           toast.success("Account Created Successfully");
//           setState("Login");
//         }

//       } else {

//         const { data } = await axios.post(
//           backendUrl + "/api/auth/login",
//           {
//             email,
//             password,
//           }
//         );

//         if (data.success) {
//           toast.success("Login Successful");
//           navigate("/");
//         }

//       }

//     } catch (error) {
//       console.log(error);
//       toast.error(error.response?.data?.message || "Something went wrong");
//     }
//   };

//   // ================= RESET PASSWORD =================
// const resetPasswordHandler = async (e) => {
//   e.preventDefault();

//   if (!email) {
//     toast.error("Please enter your email");
//     return;
//   }

//   try {
//     const { data } = await axios.post(
//       backendUrl + "/api/auth/send-reset-otp",
//       { email }
//     );

//     if (data.success) {
//       toast.success("Reset Link Sent To Your Email");
//       setShowReset(false);
//       setEmail(""); // Clear input
//     } else {
//       toast.error(data.message || "Email not found");
//     }

//   } catch (error) {
//     console.log(error);
//     toast.error(error.response?.data?.message || "Error sending reset link");
//   }
// };

//   return (
//     <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">

//       <img
//         src={assets.logo}
//         alt=""
//         className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
//       />

//       <div className="bg-slate-900 p-10 rounded-2xl shadow-lg w-full sm:w-96 text-white">

//         <h2 className="text-3xl font-bold text-center mb-2">
//           {showReset
//             ? "Reset Password"
//             : state === "Sign Up"
//             ? "Create Account"
//             : "Login"}
//         </h2>

//         <p className="text-center text-gray-300 mb-6">
//           {showReset
//             ? "Enter your email to reset password"
//             : state === "Sign Up"
//             ? "Create your account"
//             : "Login to your account"}
//         </p>

//         {/* ================= LOGIN / SIGNUP ================= */}
//         {!showReset && (
//           <form onSubmit={onSubmitHandler} className="space-y-4">

//             {state === "Sign Up" && (
//               <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
//                 <img src={assets.person_icon} alt="" />
//                 <input
//                   type="text"
//                   placeholder="Full Name"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   className="bg-transparent outline-none w-full"
//                 />
//               </div>
//             )}

//             <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
//               <img src={assets.mail_icon} alt="" />
//               <input
//                 type="email"
//                 placeholder="Email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="bg-transparent outline-none w-full"
//               />
//             </div>

//             <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
//               <img src={assets.lock_icon} alt="" />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="bg-transparent outline-none w-full"
//               />
//             </div>

//             {state === "Login" && (
//               <p
//                 onClick={() => setShowReset(true)}
//                 className="text-sm text-blue-400 cursor-pointer"
//               >
//                 Forgot Password?
//               </p>
//             )}

//             <button
//               type="submit"
//               className="w-full py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold"
//             >
//               {state === "Sign Up" ? "Create Account" : "Login"}
//             </button>

//           </form>
//         )}

//         {/* ================= RESET PASSWORD ================= */}
//         {showReset && (
//           <form onSubmit={resetPasswordHandler} className="space-y-4">

//             <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
//               <img src={assets.mail_icon} alt="" />
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="bg-transparent outline-none w-full"
//               />
//             </div>

//             <button
         
//               type="submit"
//               className="w-full py-2.5 rounded-full bg-green-600 hover:bg-green-700 transition font-semibold"
//             >
//               Send Reset Link
//             </button>

//             <p
//               onClick={() => setShowReset(false)}
//               className="text-center text-sm text-blue-400 cursor-pointer"
//             >
//               Back to Login
//             </p>

//           </form>
//         )}

//         {/* ================= TOGGLE ================= */}
//         {!showReset && (
//           <p className="text-center text-sm text-gray-300 mt-4">

//             {state === "Sign Up"
//               ? "Already have an account?"
//               : "Don't have an account?"}

//             <span
//               onClick={() =>
//                 setState(state === "Sign Up" ? "Login" : "Sign Up")
//               }
//               className="text-blue-400 cursor-pointer ml-1 font-semibold"
//             >
//               {state === "Sign Up" ? "Login" : "Sign Up"}
//             </span>

//           </p>
//         )}

//       </div>
//     </div>
//   );
// };

// export default Login;


import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);

  const [state, setState] = useState("Sign Up"); // Sign Up / Login
  const [showReset, setShowReset] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ================= LOGIN / REGISTER =================
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/auth/register", {
          name,
          email,
          password,
        });

        if (data.success) {
          toast.success("Account Created Successfully");
          setState("Login");
          setName("");
          setPassword("");
        } else {
          toast.error(data.message || "Sign Up failed");
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/auth/login", {
          email,
          password,
        });

        if (data.success) {
          toast.success("Login Successful");
          navigate("/"); // Redirect to home/dashboard
        } else {
          toast.error(data.message || "Login failed");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ================= RESET PASSWORD =================
  const resetPasswordHandler = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        backendUrl + "/api/auth/send-reset-otp",
        { email }
      );

      if (data.success) {
        toast.success("Reset OTP sent to your email");

        // ✅ Navigate to EmailVerify page and pass email via state
        navigate("/email-verify", { state: { email } });

        setEmail(""); // Clear email input
      } else {
        toast.error(data.message || "Email not found");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Error sending reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">
      <img
        src={assets.logo}
        alt="Logo"
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
      />

      <div className="bg-slate-900 p-10 rounded-2xl shadow-lg w-full sm:w-96 text-white">
        <h2 className="text-3xl font-bold text-center mb-2">
          {showReset
            ? "Reset Password"
            : state === "Sign Up"
            ? "Create Account"
            : "Login"}
        </h2>

        <p className="text-center text-gray-300 mb-6">
          {showReset
            ? "Enter your email to reset password"
            : state === "Sign Up"
            ? "Create your account"
            : "Login to your account"}
        </p>

        {/* ================= LOGIN / SIGNUP ================= */}
        {!showReset && (
          <form onSubmit={onSubmitHandler} className="space-y-4">
            {state === "Sign Up" && (
              <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
                <img src={assets.person_icon} alt="Name Icon" />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-transparent outline-none w-full"
                />
              </div>
            )}

            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
              <img src={assets.mail_icon} alt="Email Icon" />
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent outline-none w-full"
              />
            </div>

            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
              <img src={assets.lock_icon} alt="Password Icon" />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent outline-none w-full"
              />
            </div>

            {state === "Login" && (
              <p
                onClick={() => setShowReset(true)}
                className="text-sm text-blue-400 cursor-pointer"
              >
                Forgot Password?
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold disabled:opacity-50"
            >
              {loading
                ? state === "Sign Up"
                  ? "Creating..."
                  : "Logging in..."
                : state === "Sign Up"
                ? "Create Account"
                : "Login"}
            </button>
          </form>
        )}

        {/* ================= RESET PASSWORD ================= */}
        {showReset && (
          <form onSubmit={resetPasswordHandler} className="space-y-4">
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]">
              <img src={assets.mail_icon} alt="Email Icon" />
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent outline-none w-full"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <p
              onClick={() => setShowReset(false)}
              className="text-center text-sm text-blue-400 cursor-pointer"
            >
              Back to Login
            </p>
          </form>
        )}

        {/* ================= TOGGLE ================= */}
        {!showReset && (
          <p className="text-center text-sm text-gray-300 mt-4">
            {state === "Sign Up"
              ? "Already have an account?"
              : "Don't have an account?"}
            <span
              onClick={() =>
                setState(state === "Sign Up" ? "Login" : "Sign Up")
              }
              className="text-blue-400 cursor-pointer ml-1 font-semibold"
            >
              {state === "Sign Up" ? "Login" : "Sign Up"}
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;