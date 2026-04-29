
import React from 'react';
import { motion } from 'framer-motion';

export default function PageHeader({ title, subtitle, gradientText }) {
  return (
    <div className="relative pt-40 pb-24 md:pt-48 md:pb-32 text-center overflow-hidden bg-neutral-950">
       <div 
        className="absolute inset-0 bg-grid-white/[0.05] "
        style={{ maskImage: 'linear-gradient(to_bottom, white 5%, transparent 80%)' }}
      ></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h1 
          className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {title} {gradientText && (
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">
              {gradientText}
            </span>
          )}
        </motion.h1>
        {subtitle && (
          <motion.p 
            className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-neutral-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
           {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
