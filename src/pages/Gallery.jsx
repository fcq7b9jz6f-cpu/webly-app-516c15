import React from 'react';
import PageHeader from '../components/PageHeader';
import { motion } from 'framer-motion';

const images = [
    "https://images.unsplash.com/photo-1514525253361-bee8d4a9747c?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1453733190371-0a9bedd82893?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1514525253361-bee8d4a9747c?q=80&w=1964&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1964&auto=format&fit=crop"
];

export default function Gallery() {
  return (
    <div className="bg-black min-h-screen">
      <PageHeader 
        title="معرض" 
        gradientText="الصور"
        subtitle="لمحات بصرية من حياة ومسرح كوكب الشرق."
      />
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-2xl overflow-hidden bg-neutral-900"
            >
              <img src={img} alt="Gallery" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
