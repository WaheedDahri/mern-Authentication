// import React from 'react';
// import { assets } from '../assets/assets';

// const Header = () => {
//   return (
//     <div>
//       <img src={assets.header_img} className='w-36 h-36 rounded-full mb-6' alt="" />
//       <h1>hey Developer <img src={assets.hand_wave} className='w-8 aspect-square' alt="" /> </h1>
//       <h2>wellcome to our app</h2>
//       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, ex quasi 
//         tempore magni iusto laborum consequatur odio laboriosam deserunt at dolores, 
//         rerum maiores tempora eum! Illo iste magnam ipsa vero.
//     </p>
//     <button>Get Started</button>
//     </div>
//   );
// }

// export default Header;


import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center text-center px-6 py-16 mt-14">

      {/* Profile Image */}
      <img
        src={assets.header_img}
        className="w-40 h-40 rounded-full mb-6 object-cover shadow-md"
        alt="Header"
      />

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-2">
        Hey Developer
        <img
          src={assets.hand_wave}
          className="w-8 h-8"
          alt="Wave"
        />
      </h1>

      {/* Sub Heading */}
      <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mt-2">
        Welcome to Our App 🚀
      </h2>

      {/* Paragraph */}
      <p className="max-w-2xl text-gray-600 mt-4 leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Illum, ex quasi tempore magni iusto laborum consequatur
        odio laboriosam deserunt at dolores, rerum maiores tempora
        eum! Illo iste magnam ipsa vero.
      </p>

      {/* Button */}
      <button
        onClick={() => navigate("/login")}
        className="mt-6 px-6 py-3 text-shadow-black bg-transparent rounded-xl transition duration-300 shadow-md"
      >
        Get Started
      </button>

     

    </div>
  );
};

export default Header;