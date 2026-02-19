import React, { useState } from 'react';
import { Phone, Mail, ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ASSETS = {
  logo: "https://i.ibb.co.com/3mTS24BM/Euro-TSI-Logo.webp",
};

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Top Bar */}
      <div className="bg-slate-950 text-slate-400 text-xs py-2 border-b border-slate-800 hidden md:block">
        <div className="container mx-auto px-6 flex justify-end items-center gap-6">
          <a href="tel:+353212066591" className="flex items-center gap-2 hover:text-white transition-colors">
            <Phone size={14} /> <span>+353 212 066 591</span>
          </a>
          <a href="mailto:info@eurotsi.com" className="flex items-center gap-2 hover:text-white transition-colors">
            <Mail size={14} /> <span>info@eurotsi.com</span>
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <header className="bg-euro-navy/90 backdrop-blur-xl border-b border-slate-800 shadow-2xl">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img src={ASSETS.logo} alt="EuroTSI - CCTV & Technology For Business" className="h-12 md:h-14 w-auto object-contain" />
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <div className="group relative">
              <button className="flex items-center gap-1 hover:text-white transition-colors">
                All Service <ChevronDown size={14} />
              </button>
            </div>
            <div className="group relative">
              <button className="flex items-center gap-1 hover:text-white transition-colors">
                Locations <ChevronDown size={14} />
              </button>
            </div>
            <a href="#" className="hover:text-white transition-colors">Blog</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <button className="bg-euro-red hover:bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded transition-all shadow-lg hover:shadow-euro-red/40">
              Get a Free Quote
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: '100vh', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-euro-navy fixed inset-0 top-[70px] z-40 overflow-y-auto px-6 py-8"
          >
            <nav className="flex flex-col gap-6 text-lg font-medium text-white">
              <a href="#">Home</a>
              <a href="#">All Service</a>
              <a href="#">Locations</a>
              <a href="#">Blog</a>
              <a href="#">Contact</a>
              <hr className="border-slate-800" />
              <button className="bg-euro-red text-white py-4 rounded font-bold uppercase tracking-wide w-full">
                Get a Free Quote
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Header;