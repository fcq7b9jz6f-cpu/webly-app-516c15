
import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

const songs = [
  {
    title: 'الأطلال',
    year: '1966',
    image: 'https://images.unsplash.com/photo-1599582301385-d6981845d471?q=80&w=1974&auto=format&fit=crop',
  },
  {
    title: 'أنت عمري',
    year: '1964',
    image: 'https://images.unsplash.com/photo-1577786433292-e611b838c645?q=80&w=1974&auto=format&fit=crop',
  },
  {
    title: 'سيرة الحب',
    year: '1964',
    image: 'https://images.unsplash.com/photo-1621379966524-3a5e808383f7?q=80&w=1974&auto=format&fit=crop',
  },
  {
    title: 'ألف ليلة وليلة',
    year: '1969',
    image: 'https://images.unsplash.com/photo-1516997121675-4c2d16867f0d?q=80&w=1964&auto=format&fit=crop',
  }
];

export default function FeaturedSongs() {
  return (
    <section className="py-24 md:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            روائع لا تُنسى
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-neutral-400">
            مختارات من أجمل ما غنت كوكب الشرق، أغانٍ أصبحت جزءاً من وجدان الأمة العربية.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {songs.map((song, index) => (
            <motion.div
              key={song.title}
              className="group relative rounded-3xl overflow-hidden transform transition-all duration-300 hover:-translate-y-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              viewport={{ once: true }}
            >
              <img src={song.image} alt={song.title} className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold">{song.title}</h3>
                <p className="text-sm text-neutral-300">{song.year}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
           <NavLink 
            to="/discography"
            className="inline-block px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full shadow-lg shadow-fuchsia-500/30 hover:scale-105 transition-transform duration-300"
          >
            استعراض كل الأغاني
          </NavLink>
        </div>
      </div>
    </section>
  );
}
