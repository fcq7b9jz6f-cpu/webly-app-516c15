
import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';

export default function Hero() {
  return (
    <div 
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden pt-20"
      style={{ 
        backgroundImage: 'url(https://images.unsplash.com/photo-1560961633-14a0957ce7ea?q=80&w=1935&auto=format&fit=crop)', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center', 
        backgroundAttachment: 'fixed' 
      }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
      
      <div className="relative container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white">
            صوت مصر الخالد
          </h1>
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight uppercase">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">كوكب الشرق</span>
          </h2>
        </motion.div>
        
        <motion.p 
          className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-neutral-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          استكشف مسيرة وإرث أيقونة الغناء العربي التي أسرت قلوب الملايين حول العالم بصوتها الأسطوري وفنها الراقي.
        </motion.p>

        <motion.div 
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <NavLink 
            to="/biography"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-orange-500 to-red-600 rounded-full shadow-[0_4px_20px_rgba(252,109,58,0.4)] hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105"
          >
            اكتشف مسيرتها
          </NavLink>
          <NavLink 
            to="/discography"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-neutral-200 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300"
          >
             <span>أغانيها الخالدة</span>
             <MoveLeft className="w-5 h-5 mr-2" />
          </NavLink>
        </motion.div>
      </div>
    </div>
  );
}
