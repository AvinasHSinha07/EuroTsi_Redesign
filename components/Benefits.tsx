import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, TrendingUp, Server, CheckCircle2 } from 'lucide-react';

const Benefits: React.FC = () => {
  return (
    <section className="bg-euro-navy py-24 relative overflow-hidden">
      {/* Background Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(30,41,59,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.3)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none"></div>
      
      {/* Radial Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-euro-red/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-6"
          >
             <div className="h-px w-12 bg-gradient-to-r from-transparent to-euro-red"></div>
             <span className="text-euro-red font-mono text-xs tracking-[0.2em] uppercase">Why Partner With Us</span>
             <div className="h-px w-12 bg-gradient-to-l from-transparent to-euro-red"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
          >
            BENEFITS OF CHOOSING <span className="text-transparent bg-clip-text bg-gradient-to-r from-euro-red to-red-400">EUROTSI</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed"
          >
            EuroTSI is more than a security installer—we are a strategic partner in your safety infrastructure, delivering European-standard compliance and reliability.
          </motion.p>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Column 1: Advantages */}
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="group relative bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-slate-600 transition-all duration-300 flex flex-col"
          >
             {/* Hover Glow */}
             <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>

             <div className="mb-8">
                <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300 shadow-lg border border-slate-700">
                   <Globe size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Key Advantages</h3>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-mono">Global Standards, Local Teams</p>
             </div>

             <ul className="space-y-4 flex-1">
                {[
                  { label: "Pan-European Reach", desc: "Local teams in 100+ cities." },
                  { label: "Certified Engineers", desc: "EN/ISO-trained technicians." },
                  { label: "GDPR Compliant", desc: "Secure data storage protocols." },
                  { label: "24/7 Monitoring", desc: "Real-time alerts via cloud." },
                  { label: "Custom Design", desc: "Scalable future-ready architecture." },
                  { label: "Rapid Support", desc: "Fast response maintenance." },
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-400">
                     <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                     <span><strong className="text-slate-200">{item.label}:</strong> {item.desc}</span>
                  </li>
                ))}
             </ul>
          </motion.div>

          {/* Column 2: Technical Excellence */}
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="group relative bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-slate-600 transition-all duration-300 flex flex-col"
          >
             <div className="absolute inset-0 bg-gradient-to-b from-euro-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>

             <div className="mb-8">
                <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center text-euro-red mb-6 group-hover:bg-euro-red group-hover:text-white transition-colors duration-300 shadow-lg border border-slate-700">
                   <ShieldCheck size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Technical Excellence</h3>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-mono">Strict EU Compliance</p>
             </div>

             <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800/50 mb-6">
                <p className="text-xs text-slate-400 italic">
                  "All EuroTSI installations are performed according to strict EN 50132-7 & EN 62676 standards."
                </p>
             </div>

             <ul className="space-y-4 flex-1">
                {[
                  "PoE (Power over Ethernet) Efficiency",
                  "Structured Cabling per EN 50173",
                  "Redundant Cloud Recording",
                  "Multi-user Audit Logs",
                  "Periodic System Integrity Audits"
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-400">
                     <Server size={14} className="mt-1 text-euro-red shrink-0" />
                     <span>{item}</span>
                  </li>
                ))}
             </ul>
          </motion.div>

          {/* Column 3: Case Study */}
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.3 }}
             className="group relative rounded-2xl p-8 overflow-hidden flex flex-col border border-slate-800 bg-slate-900"
          >
             {/* Background Image */}
             <div className="absolute inset-0">
                <img 
                   src="https://i.ibb.co.com/dJDHRDR2/pexels-jakubzerdzicki-27934787-scaled.jpg" 
                   alt="Case Study" 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-30 group-hover:opacity-40" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/50"></div>
             </div>

             <div className="relative z-10 mb-8">
                <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500 mb-6 border border-green-500/20 shadow-lg backdrop-blur-sm">
                   <TrendingUp size={28} />
                </div>
                <div className="inline-block px-2 py-1 bg-green-500/20 rounded text-[10px] font-bold text-green-400 uppercase tracking-wide mb-2 border border-green-500/20">Case Study</div>
                <h3 className="text-xl font-bold text-white">Retail Chain, Madrid</h3>
             </div>

             <div className="relative z-10 space-y-6 flex-1">
                <div>
                   <h4 className="text-slate-400 text-xs font-bold uppercase mb-1">Challenge</h4>
                   <p className="text-slate-300 text-sm">Standardizing security across 15 locations with inconsistent legacy systems.</p>
                </div>
                <div>
                   <h4 className="text-slate-400 text-xs font-bold uppercase mb-1">Solution</h4>
                   <p className="text-slate-300 text-sm">Networked IP cameras with centralized cloud recording.</p>
                </div>
                
                <div className="mt-auto bg-slate-900/80 backdrop-blur border border-green-500/30 p-4 rounded-xl">
                   <div className="flex items-end gap-2">
                      <span className="text-3xl font-bold text-white">98%</span>
                      <span className="text-green-400 text-sm font-bold mb-1.5">Reduction</span>
                   </div>
                   <p className="text-xs text-slate-400">in security incidents within 3 months.</p>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Benefits;