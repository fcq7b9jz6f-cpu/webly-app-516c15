
import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="py-24 md:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.7 }}
           viewport={{ once: true }}
        >
           <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase">
            شارك بكلمة في <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300">حب كوكب الشرق</span>
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-neutral-300">
                كن جزءًا من هذا الصرح التكريمي. اترك رسالتك في سجل الزوار وشاركنا بذكرياتك ومشاعرك تجاه فنانة الأجيال.
            </p>
            <div className="mt-10">
                 <NavLink 
                    to="/guestbook"
                    className="inline-block px-10 py-5 text-xl font-bold text-white bg-gradient-to-r from-orange-500 to-red-600 rounded-full shadow-[0_4px_20px_rgba(252,109,58,0.4)] hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105"
                >
                    توجه إلى سجل الزوار
                </NavLink>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
