import React from 'react';
import { Phone, MapPin, Mail, Facebook, Youtube, Music, ExternalLink } from 'lucide-react';

const ASSETS = {
  logo: "https://i.ibb.co.com/3mTS24BM/Euro-TSI-Logo.webp",
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050914] pt-24 pb-12 border-t border-slate-900 text-slate-400 text-xs relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Brand Column (Span 4) */}
          <div className="lg:col-span-4 space-y-8">
            <a href="/" className="block">
               <img src={ASSETS.logo} alt="EuroTSI" className="h-14 w-auto object-contain brightness-200 contrast-0 opacity-80 hover:opacity-100 transition-opacity" />
            </a>
            <p className="leading-relaxed text-slate-500 max-w-sm text-sm">
              EuroTSI specializes in CCTV installation, security alarms, and structured cabling services. We provide reliable, customized solutions to protect your property and ensure seamless connectivity for homes and businesses.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Facebook size={18} />, href: '#' },
                { icon: <Youtube size={18} />, href: '#' },
                { icon: <Music size={18} />, href: '#' }
              ].map((social, i) => (
                <a key={i} href={social.href} className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-euro-red hover:text-white hover:border-euro-red transition-all duration-300">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Column (Span 2) */}
          <div className="lg:col-span-2 lg:col-start-6">
             <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8 flex items-center gap-2">
                <div className="w-1 h-4 bg-euro-red rounded-sm"></div>
                Company
             </h4>
             <ul className="space-y-4">
               {['Home', 'All Service', 'Blog', 'Contact', 'Cookie Policy (EU)'].map((item) => (
                 <li key={item}>
                   <a href="#" className="flex items-center gap-2 hover:text-white transition-colors group">
                     <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-euro-red transition-colors"></span>
                     {item}
                   </a>
                 </li>
               ))}
             </ul>
          </div>

          {/* Contact Columns (Span 6 split into 2) */}
          <div className="lg:col-span-3">
             <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8 flex items-center gap-2">
                <div className="w-1 h-4 bg-euro-red rounded-sm"></div>
                Contact
             </h4>
             
             <div className="space-y-6">
                <div className="group">
                    <p className="text-xs font-bold text-slate-500 uppercase mb-1 flex items-center gap-2">
                        <Phone size={12} /> Call Us
                    </p>
                    <a href="tel:+353212066591" className="text-lg text-white font-mono hover:text-euro-red transition-colors block">
                        +353 212 066 591
                    </a>
                </div>

                <div className="group">
                    <p className="text-xs font-bold text-slate-500 uppercase mb-1 flex items-center gap-2">
                        <Mail size={12} /> Email Us
                    </p>
                    <a href="mailto:info@eurotsi.com" className="text-base text-white hover:text-euro-red transition-colors block">
                        info@eurotsi.com
                    </a>
                </div>
             </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8 flex items-center gap-2">
                <div className="w-1 h-4 bg-euro-red rounded-sm"></div>
                Visit Us
             </h4>
            <div className="group">
                <p className="text-slate-400 leading-relaxed text-sm group-hover:text-slate-300 transition-colors">
                    Unit 3D North Point House,<br/>
                    North Point Business Park,<br/>
                    Old Mallow Road Cork,<br/>
                    T23 AT2P<br/>
                    Ireland
                </p>
                <a href="#" className="inline-flex items-center gap-1 text-euro-red mt-4 text-[10px] font-bold uppercase tracking-wider hover:underline">
                    Get Directions <ExternalLink size={10} />
                </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-900/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 font-mono text-[10px] uppercase tracking-wide">
            Copyright © 2026 Euro TSI. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;