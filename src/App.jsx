import './App.css'
import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx'

import Home from './pages/home.jsx'
import Recipies from './pages/recipies.jsx'
import Settings from './pages/settings.jsx'
import Signup from './pages/signup.jsx'   // ✅ ADD THIS

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

function App() {
  return (
    <Router>
      <Navbar />

      <div className="containermain">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipies" element={<Recipies />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/signup" element={<Signup />} />   {/* ✅ ADD THIS */}
        </Routes>
      </div>

      <Footer />
    </Router>
  )
}

export default App