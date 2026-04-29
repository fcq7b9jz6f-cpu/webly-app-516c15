
import React from 'react';
import PageHeader from '../components/PageHeader';
import Timeline from '../components/Timeline';
import Stats from '../components/Stats';
import { motion } from 'framer-motion';

export default function Biography() {
  return (
    <div className="bg-black">
      <PageHeader 
        title="مسيرة" 
        gradientText="أسطورية"
        subtitle="من طفلة معجزة في قرية بسيطة إلى سيدة الغناء العربي التي تربع على عرش الفن لعقود."
      />
      
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            <motion.div 
              className="lg:col-span-1 sticky top-28"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
               <img src="https://images.unsplash.com/photo-1616684535093-22cc4b4a3b04?q=80&w=1974&auto=format&fit=crop" 
                    alt="أم كلثوم في شبابها" 
                    className="rounded-3xl object-cover w-full h-auto shadow-2xl shadow-fuchsia-500/10"/>
              <div className="mt-6 p-6 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl">
                <h3 className="text-2xl font-bold text-white">البطاقة الشخصية</h3>
                 <ul className="mt-4 space-y-2 text-neutral-300">
                    <li><strong className="text-white">الاسم:</strong> فاطمة إبراهيم السيد البلتاجي</li>
                    <li><strong className="text-white">الميلاد:</strong> 31 ديسمبر 1898 (تاريخ تقديري)</li>
                    <li><strong className="text-white">الوفاة:</strong> 3 فبراير 1975</li>
                    <li><strong className="text-white">مكان الميلاد:</strong> طماي الزهايرة، مصر</li>
                 </ul>
              </div>
            </motion.div>
            
            <motion.div 
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
                <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase text-white mb-8">
                  من البدايات إلى <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400">المجد</span>
                </h2>
                <p className="text-neutral-300 text-lg leading-relaxed mb-6">
                  بدأت أم كلثوم مسيرتها الفنية في سن الطفولة، حيث كان والدها يصطحبها معه للإنشاد في الموالد والأفراح. لاحظ قوة صوتها مبكرًا وألحقها بكُتّاب القرية. كانت ترتدي زي الغلمان في البداية لتتمكن من الغناء أمام الجمهور المحافظ.
                </p>
                <p className="text-neutral-300 text-lg leading-relaxed">
                  الانتقالة الكبرى كانت في عشرينيات القرن الماضي عندما انتقلت إلى القاهرة. هناك، بدأت مسيرتها الاحترافية، وتعرفت على كبار الملحنين والشعراء مثل أحمد رامي، محمد القصبجي، ثم رياض السنباطي وبليغ حمدي، الذين صنعوا معها تاريخًا موسيقيًا فريدًا.
                </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Timeline />
      <Stats />

    </div>
  );
}
