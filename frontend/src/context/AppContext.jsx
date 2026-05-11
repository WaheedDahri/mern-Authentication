// import { createContext, useState } from "react";

// // Create Context
// export const AppContext = createContext();

// export const AppContextProvider = (props) => {
//     const backendUrl = import.meta.env.VITE_BACKEND_URL
//     const [isLoggedin, setIsLoggedin] = useState(false);
//       const [userData, setUserData] = useState(false);


//   const value = {
//     // Add global state & functions here later
//     backendUrl,
//     isLoggedin, setIsLoggedin,
//     userData, setUserData
//   };

//   return (
//     <AppContext.Provider value={value}>
//       {props.children}
//     </AppContext.Provider>
//   );
// };


import { createContext, useEffect, useState } from "react";
import axios from "axios";

// Create Context
export const AppContext = createContext();

export const AppContextProvider = (props) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL||"http://localhost:5000";

  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Function to get user data from backend
  const getUserData = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/user/data",
        { withCredentials: true }
      );

      if (data.success) {
        setUserData(data.user);
        setIsLoggedin(true);
      } else {
        setIsLoggedin(false);
        setUserData(null);
      }

    } catch (error) {
      console.log("User not authenticated");
      setIsLoggedin(false);
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Check authentication when app loads
  useEffect(() => {
    getUserData();
  }, []);

  const value = {
    backendUrl,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
    getUserData,
    loading
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};