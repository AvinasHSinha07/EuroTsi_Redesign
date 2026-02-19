import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Globe2, ChevronRight, Activity } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-euro-navy">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full"
        >
            <img 
            src="https://i.ibb.co.com/XZHTH7Z5/industrial-1.jpg" 
            alt="CCTV Camera Background" 
            className="w-full h-full object-cover opacity-30 object-center"
            />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-euro-navy via-euro-navy/80 to-euro-navy"></div>
        
        {/* Tech Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Header Section */}
        <div className="text-center max-w-5xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-euro-red/10 border border-euro-red/20 mb-8 backdrop-blur-md"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-euro-red animate-pulse"></div>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-euro-red uppercase">
              Smart Security For Every Business And Home
            </span>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5 }}
             className="relative inline-block"
          >
              {/* Decorative Brackets */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-slate-600/50 hidden md:block"></div>
              <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-slate-600/50 hidden md:block"></div>
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-slate-600/50 hidden md:block"></div>
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-slate-600/50 hidden md:block"></div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white uppercase tracking-tighter leading-[0.9]">
                CCTV Installation <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-500">Across Europe</span>
              </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500 font-medium tracking-wide uppercase"
          >
             <span className="hover:text-white transition-colors cursor-pointer">Home</span> 
             <ChevronRight size={10} className="text-euro-red" />
             <span className="text-slate-300">CCTV Installation</span>
          </motion.div>
        </div>

        {/* Content Card - Glassmorphism */}
        <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="relative bg-slate-900/40 border border-white/5 p-1 rounded-3xl backdrop-blur-xl shadow-2xl max-w-6xl mx-auto"
        >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-euro-navy p-2 rounded-full border border-slate-800 shadow-xl">
                 <div className="w-14 h-14 bg-euro-red rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(229,57,53,0.4)]">
                    <Activity size={28} />
                 </div>
            </div>

            <div className="bg-gradient-to-b from-euro-navy/90 to-euro-navy/60 rounded-[20px] p-8 md:p-12 border border-white/5">
                <div className="text-center max-w-3xl mx-auto mb-12 mt-4">
                    <h2 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide mb-6">
                    European Security You Can Trust
                    </h2>
                    <p className="text-slate-300 text-base md:text-lg leading-relaxed font-light">
                    In a continent where business never sleeps, security is essential. EuroTSI specializes in CCTV installation across Europe, providing tailored video-surveillance solutions that combine advanced AI technology, high-definition imagery, and cloud-based storage. Whether you manage a corporate office in Berlin, a logistics hub in Paris, or a villa in Rome, our systems give you 24/7 remote access and real-time monitoring so you stay in control wherever you are. From planning to installation to maintenance — EuroTSI keeps Europe secure.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 lg:gap-12 mt-12">
                    {/* Feature 1 */}
                    <div className="group relative bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-800 hover:border-euro-red/30 transition-all duration-300 hover:bg-slate-900/80">
                         <div className="flex flex-col md:flex-row gap-6 items-start">
                             <div className="w-12 h-12 bg-euro-surface rounded-lg flex items-center justify-center text-euro-red shrink-0 group-hover:scale-110 transition-transform">
                                <ShieldCheck size={24} />
                             </div>
                             <div>
                                <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                                    Protect your property with EuroTSI's expert <span className="text-white font-bold">CCTV installation services</span> engineered for reliability, compliance, and complete peace of mind.
                                </p>
                             </div>
                         </div>
                    </div>

                    {/* Feature 2 */}
                    <div className="group relative bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-800 hover:border-euro-red/30 transition-all duration-300 hover:bg-slate-900/80">
                         <div className="flex flex-col md:flex-row gap-6 items-start">
                             <div className="w-12 h-12 bg-euro-surface rounded-lg flex items-center justify-center text-euro-red shrink-0 group-hover:scale-110 transition-transform">
                                <Globe2 size={24} />
                             </div>
                             <div>
                                <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                                    With over <span className="text-white font-bold">1800 sites secured</span> across Europe, our certified engineers deliver custom camera systems that watch over what matters most — your business, employees, and family.
                                </p>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;