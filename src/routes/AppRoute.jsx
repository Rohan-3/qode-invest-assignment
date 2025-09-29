import React from 'react'
import { Routes, Route } from "react-router";
import Portfolio from '../components/portfolio/Portfolio';
import Home from '../components/home/Home';

const AppRoute = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path='*' element={<Home />} />
    </Routes>
    </>
  )
}

export default AppRoute