
import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '50+', label: 'عاماً من العطاء الفني' },
  { value: '~300', label: 'أغنية مسجلة' },
  { value: '70+', label: 'ملحن وشاعر' },
  { value: '40M', label: 'مستمع شهري الآن' },
];

export default function Stats() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              viewport={{ once: true }}
            >
              <p className="text-5xl md:text-7xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300">
                {stat.value}
              </p>
              <p className="mt-2 text-base md:text-lg text-neutral-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
