import 'bootstrap-icons/font/bootstrap-icons.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Landing from './components/Landing.jsx'
import Services from './components/Services.jsx'
import BusinessModel from './components/Features/BusinessModel.jsx'
import Dashboard from './components/Dashboard/Dashboard.jsx'
import FeaturePage from './components/Features/FeaturePage.jsx'
import LoginScreen from './components/Features/LoginScreen.jsx'

// NAYI IMPORT
import UpSkillPage from './components/UpSkillPage.jsx'

import './App.css'
import './components/Navbar.css'
import './components/Footer.css'
import './components/Landing.css'
import './components/Services.css'
import './components/Features/BusinessModel.css'
import './components/Features/FeaturePage.css'
import './components/Common/Loader.css'
import './components/Dashboard/Dashboard.css'
import './components/Dashboard/Terminal.css'
import './components/Features/UniversalCmdLineFeature.css'

// NAYI CSS IMPORT
import './components/UpSkillPage.css'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/services" element={<Services />} />
          <Route path="/business-model" element={<BusinessModel />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/feature/:featureId" element={<FeaturePage />} />
          <Route path="/login" element={<LoginScreen />} />
          
          {/* NAYI ROUTE */}
          <Route path="/upskill" element={<UpSkillPage />} />

        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App