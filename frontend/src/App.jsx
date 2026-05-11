import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/login'
import ResetPassword from './pages/ResetPassword'
import Home from './pages/Home'
import EmailVerify from './pages/EmailVerify'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/email-verify" element={<EmailVerify />} />
      </Routes>
      <ToastContainer/>
    </div>
  )
}

export default App