import React from 'react';
import { Eye, Moon, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { icon: <Eye size={24} />, title: "ULTRA HIGH RESOLUTION", sub: "(HD / 4K)" },
  { icon: <Moon size={24} />, title: "NIGHT VISION", sub: "" },
  { icon: <Activity size={24} />, title: "MOTION DETECTION", sub: "" },
];

const FeaturesStrip: React.FC = () => {
  // Create a base set large enough to cover standard screens (4 repetitions of the 3 items)
  // This ensures the content is wide enough so that when we duplicate it for the loop, we don't see gaps.
  const baseSet = [...features, ...features, ...features, ...features];
  
  // Double the set to create the seamless loop buffer
  const marqueeContent = [...baseSet, ...baseSet];

  return (
    <section className="bg-euro-navy border-y border-slate-900 py-12 overflow-hidden relative z-20">
      {/* Gradient Masks for smooth fade in/out */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-euro-navy via-euro-navy/80 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-euro-navy via-euro-navy/80 to-transparent z-10 pointer-events-none"></div>

      <div className="flex items-center">
        <motion.div 
          className="flex gap-20 md:gap-32 flex-nowrap"
          animate={{ x: "-50%" }}
          transition={{ 
            duration: 60, 
            ease: "linear", 
            repeat: Infinity 
          }}
          style={{ width: "fit-content" }}
        >
          {marqueeContent.map((item, i) => (
             <div key={i} className="flex items-center gap-5 group shrink-0">
               <div className="relative">
                 <div className="absolute inset-0 bg-euro-red/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <div className="relative w-14 h-14 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center text-slate-300 group-hover:text-euro-red group-hover:border-euro-red/50 transition-colors duration-300">
                   {item.icon}
                 </div>
               </div>
               
               <div>
                 <h3 className="text-white font-bold tracking-widest uppercase text-sm flex items-center gap-2">
                   {item.title} <span className="text-euro-red text-xs">{item.sub}</span>
                 </h3>
                 <p className="text-slate-500 text-xs font-mono mt-1 uppercase tracking-wider">
                   Trust us to deliver reliable solutions.
                 </p>
               </div>
             </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesStrip;