
import React from 'react';
import { motion } from 'framer-motion';
import { Music, Landmark, Heart } from 'lucide-react';

const features = [
  {
    icon: Music,
    title: 'صوت لا يتكرر',
    description: 'امتلكت أم كلثوم صوتًا من نوع كونترالتو، تميّز بقوته ونقائه وقدرته الفريدة على التعبير عن أعقد المشاعر.',
  },
  {
    icon: Landmark,
    title: 'أيقونة ثقافية',
    description: 'لم تكن مجرد مطربة، بل كانت رمزًا ثقافيًا مصريًا وعربيًا، ولقبت بـ "سيدة الغناء العربي" و"كوكب الشرق".',
  },
  {
    icon: Heart,
    title: 'تأثير عابر للأجيال',
    description: 'بعد عقود من رحيلها، لا يزال فنها حيًا ومؤثرًا، يلهم الفنانين ويطرب المستمعين في جميع أنحاء العالم.',
  },
];

export default function Introduction() {
  return (
    <section className="py-24 md:py-32 bg-neutral-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-center text-white">جوهرة الفن العربي</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-neutral-400 text-center">
            أم كلثوم، الاسم الذي أصبح مرادفًا للطرب الأصيل. رحلة فنية استثنائية امتدت لأكثر من نصف قرن، قدمت فيها فنًا راقيًا وموسيقى خالدة.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-8 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl transform transition-all duration-300 hover:-translate-y-2 hover:border-fuchsia-400/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              viewport={{ once: true }}
            >
              <feature.icon className="w-12 h-12 text-fuchsia-400 mb-6" />
              <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
              <p className="mt-3 text-neutral-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
