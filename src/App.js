import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import BusAnimation from './components/BusAnimation';
import Header from './components/Header';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import WhyChooseDGIS from './components/WhyChooseDGIS';
import AboutUs from './components/AboutUs';
import Academics from './components/Academics';
import CoCurricularActivities from './components/CoCurricularActivities';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import LatestUpdates from './components/LatestUpdates';
import SchoolSpotlights from './components/SchoolSpotlights';
import Activities from './components/Activities';
import AimObjectives from './components/AimObjectives';
import Admissions from './components/Admissions';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import AdmissionsBanner from './components/AdmissionsBanner';
import ApplicationForm from './components/ApplicationForm';
import ChatBot from './components/ChatBot';
import AdminPanel from './components/AdminPanel';
import ParentTestimonials from './components/ParentTestimonials';
import FloatingActionButton from './components/FloatingActionButton';

function App() {
  const [showMainContent, setShowMainContent] = useState(false);

  const handleAnimationComplete = () => {
    setShowMainContent(true);
  };

  if (!showMainContent) {
    return <BusAnimation onAnimationComplete={handleAnimationComplete} />;
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/application-form" element={
            <>
              <Header />
              <ApplicationForm />
              <Footer />
              <ChatBot />
            </>
          } />
          <Route path="/" element={
            <>
              <Header />
              <Hero />
              <Welcome />
              <WhyChooseDGIS />
              <AboutUs />
              <Academics />
              <CoCurricularActivities />
              <Facilities />
              <Gallery />
              <ParentTestimonials />
              {/* <LatestUpdates /> */}
              {/* <SchoolSpotlights /> */}
              {/* <div className="content-split">
                <Activities />
                <AimObjectives />
              </div> */}
              <Admissions />
              <ContactUs />
              <Footer />
              <AdmissionsBanner />
              <ChatBot />
              <FloatingActionButton />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
