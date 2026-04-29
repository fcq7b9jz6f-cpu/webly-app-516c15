
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Mic, Radio, Film, Globe } from 'lucide-react';

const timelineEvents = [
    { year: '1924', title: 'الانتقال إلى القاهرة', description: 'خطوة محورية في مسيرتها، حيث بدأت بالتعرف على كبار الفنانين والملحنين.', icon: Mic },
    { year: '1928', title: 'أول أسطوانة ناجحة', description: 'حققت مونولوج "إن كنت أسامح وأنسى الآسية" نجاحًا مدويًا، مما وضعها في مصاف كبار المطربين.', icon: Star },
    { year: '1934', title: 'افتتاح الإذاعة المصرية', description: 'كانت أم كلثوم أول من غنى في افتتاح الإذاعة، مما وسع قاعدتها الجماهيرية بشكل هائل.', icon: Radio },
    { year: '1936', title: 'أول فيلم سينمائي', description: 'بطولة فيلم "وداد"، لتدخل عالم السينما وتقدم 6 أفلام ناجحة.', icon: Film },
    { year: '1964', title: 'لقاء السحاب', description: 'غنت "أنت عمري" من ألحان محمد عبد الوهاب، لتبدأ مرحلة فنية جديدة مع موسيقار الأجيال.', icon: Star },
    { year: '1967', title: 'جولات المجهود الحربي', description: 'قامت بجولات فنية تاريخية داخل مصر وخارجها لدعم المجهود الحربي بعد نكسة 1967.', icon: Globe },
    { year: '1975', title: 'الرحيل', description: 'رحلت كوكب الشرق عن عالمنا، تاركةً خلفها إرثًا فنيًا لا يموت.', icon: Star }
];

export default function Timeline() {
  return (
    <section className="py-24 md:py-32 bg-neutral-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          className="text-4xl md:text-5xl font-black tracking-tight text-center text-white uppercase mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          محطات خالدة في رحلتها
        </motion.h2>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-white/10 rounded-full"></div>
          
          {timelineEvents.map((event, index) => (
            <motion.div 
              key={index} 
              className={`flex items-center w-full mb-8 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 * index }}
              viewport={{ once: true }}
            >
              <div className="w-5/12"></div>
              <div className="w-2/12 flex justify-center">
                <div className="z-10 bg-black border-2 border-fuchsia-400 h-20 w-20 rounded-full flex items-center justify-center flex-col">
                  <event.icon className="w-6 h-6 text-fuchsia-400 mb-1"/>
                  <span className="font-bold text-lg text-white">{event.year}</span>
                </div>
              </div>
              <div className={`w-5/12 px-6 py-4 rounded-3xl border border-white/10 bg-white/[0.02] ${index % 2 === 0 ? 'text-right' : '-translate-y-4'}`}>
                <h3 className="font-bold text-xl text-white">{event.title}</h3>
                <p className="text-neutral-400 mt-2">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
