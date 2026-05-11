// import React from 'react';
// import Navbar from '../components/Navbar';
// import Header from '../components/Header';

// const Home = () => {
//   return (
//     <div className='flex flex-col items-center justify-center min-h-screen bg-[url("/bg_img.png")] bg-cover bg-center'>
//     <Navbar/>
//     <Header/>
//     </div>
//   );
// }

// export default Home;


import React from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";

const Home = () => {
  return (
    <div
      className="min-h-screen bg-[url('/bg_img.png')] bg-cover bg-center bg-no-repeat"
    >
      {/* Navbar Top Par */}
      <Navbar />

      {/* Header Center Me */}
      <div className="flex items-center justify-center px-4 py-10">
        <Header />
      </div>
    </div>
  );
};

export default Home;
