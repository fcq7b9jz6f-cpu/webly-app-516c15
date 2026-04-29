import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const songs = [
  { title: 'الأطلال', year: '1966', composer: 'رياض السنباطي', lyrics: 'إبراهيم ناجي' },
  { title: 'أنت عمري', year: '1964', composer: 'محمد عبد الوهاب', lyrics: 'أحمد شفيق كامل' },
  { title: 'سيرة الحب', year: '1964', composer: 'بليغ حمدي', lyrics: 'مرسي جميل عزيز' },
  { title: 'ألف ليلة وليلة', year: '1969', composer: 'بليغ حمدي', lyrics: 'مرسي جميل عزيز' },
  { title: 'حب إيه', year: '1960', composer: 'بليغ حمدي', lyrics: 'عبد الوهاب محمد' },
  { title: 'رباعيات الخيام', year: '1950', composer: 'رياض السنباطي', lyrics: 'عمر الخيام / أحمد رامي' },
  { title: 'فكروني', year: '1966', composer: 'محمد عبد الوهاب', lyrics: 'عبد الوهاب محمد' },
  { title: 'أمل حياتي', year: '1965', composer: 'محمد عبد الوهاب', lyrics: 'أحمد شفيق كامل' },
];

export default function SongGrid() {
  return (
    <section className="py-12 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {songs.map((song, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-neutral-900 border border-white/10 p-6 rounded-3xl hover:border-fuchsia-500/50 transition-colors group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="bg-fuchsia-500/10 p-3 rounded-full group-hover:bg-fuchsia-500 transition-colors">
                  <Play className="w-6 h-6 text-fuchsia-500 group-hover:text-white" />
                </div>
                <span className="text-neutral-500 text-sm">{song.year}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{song.title}</h3>
              <p className="text-neutral-400 text-sm">ألحان: {song.composer}</p>
              <p className="text-neutral-500 text-xs mt-1">كلمات: {song.lyrics}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
