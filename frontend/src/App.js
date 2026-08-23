import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import HomePage from "@/pages/Home";
import AboutPage from "@/pages/About";
import ServicesPage from "@/pages/Services";
import CareersPage from "@/pages/Careers";
import GalleryPage from "@/pages/Gallery";
import StrategicPlanPage from "@/pages/StrategicPlan";
import ContactPage from "@/pages/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/strategic-plan" element={<StrategicPlanPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Leadership & Community was deleted — nothing true had been
                supplied for it. Old path resolves home rather than 404. */}
            <Route path="/community" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  );
}

export default App;
