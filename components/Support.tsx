import React from 'react';
import { motion } from 'framer-motion';
import { Check, Wrench, Shield, Clock, ArrowRight, LifeBuoy } from 'lucide-react';

const Support: React.FC = () => {
  return (
    <section className="bg-slate-950 relative overflow-hidden border-t border-slate-900">
      <div className="grid lg:grid-cols-2">
        
        {/* Left: Visual & Main Value Prop */}
        <div className="relative h-[500px] lg:h-auto bg-euro-navy overflow-hidden group">
            <img 
                src="https://i.ibb.co.com/wNG7mzR8/pexels-asphotograpy-96612.jpg" 
                alt="Maintenance Technician" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950"></div>
            
            <div className="relative z-10 h-full flex flex-col justify-end p-10 md:p-16">
                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="w-14 h-14 bg-euro-red rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg"
                 >
                    <LifeBuoy size={28} />
                 </motion.div>
                 
                 <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
                 >
                    Ongoing Support <br/>
                    <span className="text-slate-400">& Maintenance</span>
                 </motion.h2>

                 <p className="text-slate-300 text-lg max-w-md">
                    Your security system is only as good as its upkeep. Reliability guaranteed.
                 </p>
            </div>
        </div>

        {/* Right: Detailed List & CTA */}
        <div className="bg-slate-950 p-10 md:p-16 flex flex-col justify-center">
            <div className="max-w-lg">
                <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-slate-400 leading-relaxed mb-10"
                >
                    EuroTSI offers comprehensive maintenance packages that keep your CCTV network running smoothly. From firmware updates to physical lens cleaning, we ensure your eyes on the ground never blink.
                </motion.p>

                <div className="space-y-6 mb-12">
                    {[
                        { text: "Annual and bi-annual service plans", icon: <Clock size={20} /> },
                        { text: "Firmware Updates and camera realignment", icon: <Wrench size={20} /> },
                        { text: "24/7 technical support", icon: <Shield size={20} /> },
                        { text: "Optional on-site technician visits", icon: <Check size={20} /> }
                    ].map((item, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * i }}
                            className="flex items-center gap-4 group"
                        >
                            <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 group-hover:text-euro-red group-hover:border-euro-red transition-colors">
                                {item.icon}
                            </div>
                            <span className="text-slate-300 font-medium group-hover:text-white transition-colors">{item.text}</span>
                        </motion.div>
                    ))}
                </div>

                <motion.button 
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 text-euro-red font-bold uppercase tracking-widest text-sm"
                >
                    <span>Visit CCTV Maintenance</span>
                    <ArrowRight size={16} />
                </motion.button>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Support;