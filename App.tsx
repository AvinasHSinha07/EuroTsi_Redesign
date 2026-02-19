import React from 'react';
import CCTVInstallationRedesign from './components/CCTVInstallationRedesign';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-euro-navy text-white font-sans selection:bg-euro-red selection:text-white">
      <CCTVInstallationRedesign />
    </div>
  );
};

export default App;