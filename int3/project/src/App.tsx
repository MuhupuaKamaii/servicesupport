import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import DestinationDetail from './pages/DestinationDetail';
import TourBooking from './pages/TourBooking';
import SearchResults from './pages/SearchResults';
import AdventureTours from './pages/tours/AdventureTours';
import CulturalExperiences from './pages/tours/CulturalExperiences';
import WildlifeSafaris from './pages/tours/WildlifeSafaris';
import LuxuryTravel from './pages/tours/LuxuryTravel';
import FamilyTrips from './pages/tours/FamilyTrips';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination/:id" element={<DestinationDetail />} />
        <Route path="/book/:tourId" element={<TourBooking />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/tours/adventure" element={<AdventureTours />} />
        <Route path="/tours/cultural" element={<CulturalExperiences />} />
        <Route path="/tours/wildlife" element={<WildlifeSafaris />} />
        <Route path="/tours/luxury" element={<LuxuryTravel />} />
        <Route path="/tours/family" element={<FamilyTrips />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;