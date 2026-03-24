import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './Components/Nav'
import Home from './Home'
import Footer from './Components/Footer'
import Internships from './Internships'
import ContactUs from './ContactUs'
import InternshipsDetails from './internshipsDetails'
import ServiceDetails from './ServiceDetails'
import AboutUs from './AboutUs'
import S2CPage from './pages/S2C'


function App() {

  return (
    <>
      <Router>
        <Nav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/internship' element={<Internships />} />
          <Route path='/contactus' element={<ContactUs />} />
          <Route path='/internshipdetails/:programid' element={<InternshipsDetails />} />
          <Route path='/services/:serviceId' element={<ServiceDetails />} />
          <Route path='/aboutus' element={<AboutUs />} />
           <Route path="/s2c" element={<S2CPage />} />

        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App
