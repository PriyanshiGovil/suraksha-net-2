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
import UpSkillPage from './components/UpSkillPage.jsx'
import AboutPage from './components/AboutPage.jsx'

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
import './components/UpSkillPage.css'
import './components/AboutPage.css'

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
          <Route path="/upskill" element={<UpSkillPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App