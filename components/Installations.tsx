import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, Check, ArrowRight, ShieldCheck } from 'lucide-react';

const Installations: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  // Default state: if no hover, both are equal (1.5). 
  // If hover, active is 2, inactive is 1.
  const getFlex = (id: string) => {
    if (!hovered) return 1;
    return hovered === id ? 2 : 1;
  };

  return (
    <section className="bg-euro-navy relative overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[800px] lg:h-[800px]">
        
        {/* Commercial Section */}
        <motion.div 
          className="relative flex-1 group overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-900"
          onHoverStart={() => setHovered('commercial')}
          onHoverEnd={() => setHovered(null)}
          animate={{ flex: getFlex('commercial') }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        >
          {/* Background */}
          <div className="absolute inset-0">
             <img 
               src="https://i.ibb.co.com/XZHTH7Z5/industrial-1.jpg" 
               alt="Commercial CCTV" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-slate-950/85 group-hover:bg-slate-950/75 transition-colors duration-500"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-16">
             <div className="pt-12">
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="w-16 h-16 rounded-2xl bg-euro-red/10 border border-euro-red/30 flex items-center justify-center text-euro-red mb-6 backdrop-blur-md"
                >
                   <Building2 size={32} />
                </motion.div>
                <h3 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4">Commercial <br/> & Industrial</h3>
                <div className="h-1 w-20 bg-euro-red"></div>
             </div>

             <div className="max-w-xl mt-auto">
               <p className="text-slate-300 text-lg mb-8 leading-relaxed opacity-90 font-light">
                 Protect assets, ensure compliance, and monitor operations with AI-driven surveillance designed for high-risk environments.
               </p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {[
                    "Multi-site centralized dashboard",
                    "Access control integration",
                    "Perimeter intrusion detection",
                    "Employee safety & HR compliance"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shrink-0">
                        <Check size={12} className="text-euro-red" />
                      </div>
                      <span className="text-slate-200 text-sm font-medium">{item}</span>
                    </div>
                  ))}
               </div>

               <button className="flex items-center gap-3 text-white font-bold uppercase tracking-wider group-hover:text-euro-red transition-colors text-sm md:text-base">
                 <span>View Commercial Solutions</span>
                 <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
               </button>
             </div>
          </div>
        </motion.div>

        {/* Residential Section */}
        <motion.div 
          className="relative flex-1 group overflow-hidden"
          onHoverStart={() => setHovered('residential')}
          onHoverEnd={() => setHovered(null)}
          animate={{ flex: getFlex('residential') }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        >
          {/* Background */}
          <div className="absolute inset-0">
             <img 
               src="https://i.ibb.co.com/FkqSq5DT/2-2-768x512.jpg" 
               alt="Residential CCTV" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-slate-900/90 group-hover:bg-slate-900/80 transition-colors duration-500"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-16">
             <div className="pt-12">
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 backdrop-blur-md"
                >
                   <Home size={32} />
                </motion.div>
                <h3 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4">Residential <br/> & Private Estates</h3>
                <div className="h-1 w-20 bg-cyan-500"></div>
             </div>

             <div className="max-w-xl mt-auto">
               <p className="text-slate-300 text-lg mb-8 leading-relaxed opacity-90 font-light">
                 Discreet, high-definition security that integrates seamlessly with your lifestyle. Sleep soundly knowing your perimeter is secure.
               </p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {[
                    "Smart mobile alerts & remote view",
                    "Night-vision perimeter defense",
                    "Discreet architectural design",
                    "Pet-friendly motion sensors"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shrink-0">
                        <Check size={12} className="text-cyan-400" />
                      </div>
                      <span className="text-slate-200 text-sm font-medium">{item}</span>
                    </div>
                  ))}
               </div>

               <button className="flex items-center gap-3 text-white font-bold uppercase tracking-wider group-hover:text-cyan-400 transition-colors text-sm md:text-base">
                 <span>View Residential Packages</span>
                 <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
               </button>
             </div>
          </div>
        </motion.div>

      </div>

      {/* Floating Risk Assessment Banner */}
      <div className="bg-euro-red text-white py-4 md:py-6 relative z-20">
         <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
            <ShieldCheck size={24} className="hidden md:block" />
            <p className="font-medium text-sm md:text-base">
               <span className="font-bold opacity-80 uppercase tracking-wide mr-2">The EuroTSI Promise:</span> 
               Every installation includes a comprehensive <span className="font-bold border-b border-white/30 pb-0.5">Zero-Trust Risk Assessment</span> and site survey.
            </p>
         </div>
      </div>
    </section>
  );
};

export default Installations;