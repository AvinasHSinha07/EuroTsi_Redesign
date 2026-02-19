import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScanSearch, PenTool, HardHat, Activity, Users, ShieldCheck, ChevronRight, Play, Radio, Fingerprint } from 'lucide-react';

const MaintenanceSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "01",
      title: "Free Site Survey & Consultation",
      desc: "We identify blind spots and security priorities.",
      fullDesc: "Our engineers conduct a forensic analysis of your perimeter, lighting conditions, and access points to build a threat profile unique to your location.",
      icon: <ScanSearch size={24} />,
      badge: "INITIATION",
      techSpec: "RISK: ASSESSED",
      image: "https://i.ibb.co.com/XZHTH7Z5/industrial-1.jpg"
    },
    {
      id: "02",
      title: "System Design & Planning",
      desc: "Custom layout and hardware selection per location.",
      fullDesc: "We architect a network topology that balances coverage, retention requirements, and bandwidth, ensuring zero bottlenecks in your security feed.",
      icon: <PenTool size={24} />,
      badge: "ARCHITECTURE",
      techSpec: "NET: OPTIMIZED",
      image: "https://i.ibb.co.com/dJDHRDR2/pexels-jakubzerdzicki-27934787-scaled.jpg"
    },
    {
      id: "03",
      title: "Professional Installation",
      desc: "Certified technicians ensure clean and discreet setup.",
      fullDesc: "Installation is executed by EN-certified technicians who prioritize aesthetic discretion and cabling management. We leave your site cleaner than we found it.",
      icon: <HardHat size={24} />,
      badge: "DEPLOYMENT",
      techSpec: "TEAM: DEPLOYED",
      image: "https://i.ibb.co.com/wNG7mzR8/pexels-asphotograpy-96612.jpg"
    },
    {
      id: "04",
      title: "Testing & Optimization",
      desc: "Full performance and network verification.",
      fullDesc: "We stress-test the system under various lighting and load conditions, fine-tuning motion zones and analytics to eliminate false positives.",
      icon: <Activity size={24} />,
      badge: "CALIBRATION",
      techSpec: "UPTIME: 99.99%",
      image: "https://i.ibb.co.com/dJ0GFQPF/6-2.jpg"
    },
    {
      id: "05",
      title: "Training & Aftercare",
      desc: "We teach your team how to monitor and maintain the system.",
      fullDesc: "Security is only effective if you know how to use it. We provide comprehensive training on GDPR compliance, evidence extraction, and remote monitoring apps.",
      icon: <Users size={24} />,
      badge: "HANDOVER",
      techSpec: "ACCESS: GRANTED",
      image: "https://i.ibb.co.com/FkqSq5DT/2-2-768x512.jpg"
    }
  ];

  return (
    <section className="bg-[#050914] py-24 lg:py-32 relative overflow-hidden">
      {/* --- Global Background Elements --- */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 mix-blend-overlay pointer-events-none"></div>
      {/* Cyber Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(229,57,53,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(229,57,53,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              {/* <div className="px-2 py-0.5 bg-euro-red/10 border border-euro-red/20 rounded text-[10px] font-bold text-euro-red uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-euro-red animate-pulse"></span>
                Protocol v2.4
              </div> */}
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight leading-[0.95]"
            >
              Why CCTV  <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 via-slate-400 to-slate-600">Maintenance Matters</span>
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:flex items-center gap-6 text-xs font-mono text-slate-500 uppercase tracking-wider"
          >
            <div className="flex items-center gap-2">
               <ShieldCheck size={14} className="text-euro-red" />
               <span>EN 62676 Compliant</span>
            </div>
            <div className="w-px h-4 bg-slate-800"></div>
            <div className="flex items-center gap-2">
               <Radio size={14} className="text-euro-red" />
               <span>Live Sync</span>
            </div>
          </motion.div>
        </div>

        {/* --- DESKTOP: SECURITY WALL (Horizontal Accordion) --- */}
        <div className="hidden lg:flex h-[600px] w-full gap-2">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <motion.div
                key={index}
                layout
                onClick={() => setActiveStep(index)}
                onMouseEnter={() => setActiveStep(index)}
                className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] border ${
                  isActive 
                    ? 'flex-[3.5] border-euro-red/50 shadow-[0_0_50px_rgba(229,57,53,0.15)]' 
                    : 'flex-[1] border-slate-800/50 hover:border-slate-700 grayscale hover:grayscale-0'
                }`}
              >
                {/* Background Image */}
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ${isActive ? 'scale-105 opacity-60' : 'scale-100 opacity-30'}`}
                />
                
                {/* Overlays */}
                <div className={`absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/80 to-transparent transition-opacity duration-500 ${isActive ? 'opacity-90' : 'opacity-100'}`}></div>
                
                {/* Active Scan Line Effect */}
                {isActive && (
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(229,57,53,0.1),transparent)] h-[200%] w-full animate-scan pointer-events-none"></div>
                )}

                {/* --- CONTENT LAYER --- */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  
                  {/* Top Bar */}
                  <div className="flex justify-between items-start">
                    <div className={`text-3xl font-bold font-mono transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-700'}`}>
                      {step.id}
                    </div>
                    
                    {/* Active Status Badge */}
                    <div className={`transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                        <div className="flex items-center gap-2 px-2 py-1 bg-red-500/20 rounded border border-red-500/30 backdrop-blur-md">
                           <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                           <span className="text-[9px] font-bold text-red-400 uppercase tracking-widest">REC</span>
                        </div>
                    </div>
                  </div>

                  {/* Center Icon (Inactive State) */}
                  {!isActive && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                       <div className="w-12 h-12 rounded-xl bg-slate-900/80 border border-slate-700 flex items-center justify-center text-slate-500">
                          {step.icon}
                       </div>
                    </div>
                  )}

                  {/* Bottom Content (Active State) */}
                  <div className="relative overflow-hidden">
                    {/* Title always visible but changes position/style */}
                    <div className={`transition-all duration-500 ${isActive ? 'mb-4' : 'absolute bottom-10 -left-[100px] origin-bottom-left -rotate-90 w-64'}`}>
                        <h3 className={`font-bold uppercase tracking-tight leading-none whitespace-nowrap ${isActive ? 'text-3xl text-white' : 'text-xl text-slate-500'}`}>
                            {step.title}
                        </h3>
                    </div>

                    {/* Details (Only visible when active) */}
                    {isActive && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="w-12 h-1 bg-euro-red mb-4"></div>
                            <p className="text-slate-300 text-sm leading-relaxed max-w-lg mb-6 line-clamp-3">
                                {step.fullDesc}
                            </p>
                            
                            {/* Tech Spec Grid */}
                            <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4">
                                <div>
                                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Status Phase</span>
                                    <span className="text-xs font-mono text-euro-red font-bold flex items-center gap-2">
                                        <ChevronRight size={10} /> {step.badge}
                                    </span>
                                </div>
                                <div>
                                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">System Check</span>
                                    <span className="text-xs font-mono text-white font-bold">
                                        {step.techSpec}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* --- MOBILE: VERTICAL STACK (<LG) --- */}
        <div className="lg:hidden flex flex-col gap-4">
          {steps.map((step, index) => (
             <motion.div 
               key={index}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-5%" }}
               className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg relative group"
             >
                {/* Header Image */}
                <div className="h-40 relative">
                    <img src={step.image} alt={step.title} className="w-full h-full object-cover opacity-50" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900"></div>
                    <div className="absolute top-4 right-4 w-10 h-10 bg-slate-950/50 backdrop-blur rounded-lg border border-slate-700 flex items-center justify-center text-white">
                        {step.icon}
                    </div>
                    <div className="absolute bottom-4 left-4">
                         <span className="text-4xl font-mono font-bold text-slate-700/50">{step.id}</span>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 pt-2">
                    <div className="inline-flex items-center gap-2 mb-2">
                         <span className="w-1.5 h-1.5 bg-euro-red rounded-full"></span>
                         <span className="text-[10px] font-bold text-euro-red uppercase tracking-widest">{step.badge}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {step.fullDesc}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                        <span className="text-[10px] font-mono text-slate-500 uppercase">{step.techSpec}</span>
                        <div className="p-2 rounded-full bg-slate-800 text-slate-300">
                             <ChevronRight size={14} />
                        </div>
                    </div>
                </div>
             </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
        }
        .animate-scan {
            animation: scan 4s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default MaintenanceSection;