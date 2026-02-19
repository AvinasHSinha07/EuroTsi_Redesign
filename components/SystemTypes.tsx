import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Radio, Layers, ScanEye, Check, ArrowRight, ChevronRight } from 'lucide-react';

const SystemTypes: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const systems = [
    {
      id: 'ip',
      title: "IP Network Systems",
      subtitle: "The Future of Surveillance",
      description: "High-definition digital intelligence with remote accessibility. Ideal for modern businesses requiring advanced analytics, facial recognition, and infinite scalability.",
      features: ["4K Ultra-HD Resolution", "Power over Ethernet (PoE)", "AI-Powered Analytics", "Encrypted Cloud Storage"],
      icon: <Network size={24} />,
      image: "https://i.ibb.co.com/dJDHRDR2/pexels-jakubzerdzicki-27934787-scaled.jpg",
      bestFor: "Corporate Offices & Retail"
    },
    {
      id: 'analog',
      title: "HD Analog Systems",
      subtitle: "Reliable & Cost-Effective",
      description: "Leverage existing coaxial cabling to deliver high-definition video without the need for a complete network overhaul. Zero latency, maximum reliability.",
      features: ["Zero Latency Streaming", "Cost-Efficient Retrofit", "Long-Distance Transmission", "Plug & Play Setup"],
      icon: <Radio size={24} />,
      image: "https://i.ibb.co.com/9HG4b0Ys/12-3-jpg.webp",
      bestFor: "Small Business & Upgrades"
    },
    {
      id: 'hybrid',
      title: "Hybrid Solutions",
      subtitle: "Seamless Integration",
      description: "The bridge between old and new. Combine robust analog cameras with the intelligence of IP networks on a single recorder for a phased migration strategy.",
      features: ["Mixed Infrastructure Support", "Phased Migration Path", "Unified Dashboard", "Flexible Expansion"],
      icon: <Layers size={24} />,
      image: "https://i.ibb.co.com/dJ0GFQPF/6-2.jpg",
      bestFor: "Multi-site Facilities"
    },
    {
      id: 'special',
      title: "Specialized Optics",
      subtitle: "Beyond Standard Vision",
      description: "Advanced thermal, PTZ (Pan-Tilt-Zoom), and ANPR cameras designed for critical infrastructure, perimeter defense, and extreme environmental conditions.",
      features: ["Thermal & Night Vision", "License Plate Recognition", "360° PTZ Tracking", "Explosion-Proof Options"],
      icon: <ScanEye size={24} />,
      image: "https://i.ibb.co.com/wNG7mzR8/pexels-asphotograpy-96612.jpg",
      bestFor: "Industrial & High-Security"
    }
  ];

  return (
    <section className="bg-slate-950 py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-euro-navy rounded-full blur-[128px] opacity-50 -translate-y-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-slate-800 pb-8 gap-6">
          <div className="max-w-2xl">
            <span className="text-euro-red font-bold tracking-widest text-xs uppercase mb-2 block">
              Technology Stack
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tight">
              Our CCTV Ecosystems
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md md:text-right">
            We engineer bespoke video solutions tailored to your infrastructure, security risks, and operational budget.
          </p>
        </div>

        {/* Interactive Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[600px]">
          
          {/* Left: Navigation Menu */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {systems.map((system, index) => (
              <button
                key={system.id}
                onClick={() => setActiveTab(index)}
                className={`group relative w-full text-left p-6 rounded-xl border transition-all duration-300 flex items-center gap-4 outline-none ${
                  activeTab === index 
                    ? 'bg-slate-900 border-euro-red/50 shadow-[0_0_30px_rgba(0,0,0,0.5)]' 
                    : 'bg-slate-900/30 border-slate-800 hover:bg-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Active Indicator Line */}
                {activeTab === index && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-euro-red rounded-l-xl"
                  />
                )}

                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  activeTab === index ? 'bg-euro-red text-white' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-white'
                }`}>
                  {system.icon}
                </div>

                <div>
                  <h3 className={`font-bold text-lg transition-colors ${activeTab === index ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                    {system.title}
                  </h3>
                  <p className={`text-xs transition-colors ${activeTab === index ? 'text-slate-400' : 'text-slate-500'}`}>
                    {system.subtitle}
                  </p>
                </div>

                {activeTab === index && (
                   <div className="ml-auto text-euro-red">
                     <ChevronRight size={20} />
                   </div>
                )}
              </button>
            ))}
          </div>

          {/* Right: Dynamic Content Panel */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-slate-800 bg-euro-navy shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col"
              >
                {/* Background Image with Gradient Overlay */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={systems[activeTab].image} 
                    alt={systems[activeTab].title} 
                    className="w-full h-full object-cover"
                  />
                  {/* Heavy gradient to ensure text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-slate-900/40"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent"></div>
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-end md:justify-center max-w-2xl">
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                      <span className="w-2 h-2 rounded-full bg-euro-red animate-pulse"></span>
                      <span className="text-xs font-bold text-white tracking-wider uppercase">
                        Best For: {systems[activeTab].bestFor}
                      </span>
                    </div>

                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                      {systems[activeTab].title}
                    </h3>
                    
                    <p className="text-slate-300 text-lg leading-relaxed mb-8">
                      {systems[activeTab].description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                      {systems[activeTab].features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-euro-red/20 flex items-center justify-center text-euro-red shrink-0">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span className="text-slate-300 text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <button className="flex items-center gap-3 bg-euro-red hover:bg-red-600 text-white font-bold py-4 px-8 rounded-lg transition-all group w-fit shadow-lg hover:shadow-euro-red/30">
                      <span>Get a Quote for {systems[activeTab].title.split(' ')[0]}</span>
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </motion.div>
                  
                </div>

                {/* Decorative ID Number */}
                <div className="absolute top-8 right-8 text-8xl font-bold text-white/5 font-mono pointer-events-none select-none">
                  0{activeTab + 1}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SystemTypes;