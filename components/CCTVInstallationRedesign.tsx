import React from 'react';
import Header from './Header';
import Hero from './Hero';
import MaintenanceSection from './MaintenanceSection';
import FeaturesStrip from './FeaturesStrip';
import SystemTypes from './SystemTypes';
import Installations from './Installations';
import Benefits from './Benefits';
import Support from './Support';
import Footer from './Footer';

const CCTVInstallationRedesign: React.FC = () => {
  return (
    <div className="bg-euro-navy min-h-screen text-slate-200 font-sans selection:bg-euro-red selection:text-white overflow-x-hidden">
      <Header />
      <Hero />
      <MaintenanceSection />
      <FeaturesStrip />
      <SystemTypes />
      <Installations />
      <Benefits />
      <Support />
      <Footer />
    </div>
  );
};

export default CCTVInstallationRedesign;