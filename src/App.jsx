import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'

import Courses from './pages/Courses';
import AddCourse from './pages/AddCourse';
import { Toaster } from "react-hot-toast";

function App() {


  return (
    <>
      
      <Toaster position="top-right" reverseOrder={false} />

      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Courses/>} />
        <Route path="/add" element={<AddCourse />} />
      </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
