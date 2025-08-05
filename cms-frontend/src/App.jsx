import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import Navbar from './Components/Navbar'
import Home from './Components/Home'
import ScholarshipSearch from './Components/ScholarshipSearch'
import ScholarshipDetails from './Components/ScholarshipDetails'
import Students from './Components/Students'
import Login from './Components/Login'
import Register from './Components/Register'
import Profile from './Components/Profile'
import SavedScholarships from './Components/SavedScholarships'
import ApplyScholarship from './Pages/ApplyScholarship'
import ScholarshipForm from './Components/ScholarshipForm'

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<ScholarshipSearch />} />
          <Route path="/scholarship/:id" element={<ScholarshipDetails />} />
          <Route path="/students" element={<Students />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/saved" element={<SavedScholarships />} />
          <Route path="/apply" element={<ApplyScholarship />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App