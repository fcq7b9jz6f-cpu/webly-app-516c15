
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, Award } from 'lucide-react';

export default function LegacyHighlight() {
  return (
    <section className="py-24 md:py-32 bg-neutral-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
              إرث <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400">يتجاوز الزمن</span>
            </h2>
            <p className="mt-6 text-lg text-neutral-300">
              لم يكن تأثير أم كلثوم مقتصراً على الموسيقى، بل امتد ليشكل جزءاً من الهوية الثقافية والاجتماعية للعالم العربي. صوتها وحفلاتها الشهرية كانت حدثاً يوحد الملايين.
            </p>
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-white/10 rounded-full"><Globe className="w-6 h-6 text-cyan-400" /></div>
                <div>
                  <h4 className="font-bold text-xl text-white">سفيرة الفن العربي</h4>
                  <p className="text-neutral-400 mt-1">حملت الفن المصري والعربي إلى العالم، وأصبحت حفلاتها في باريس وغيرها حديث الصحافة العالمية.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-white/10 rounded-full"><Users className="w-6 h-6 text-cyan-400" /></div>
                <div>
                  <h4 className="font-bold text-xl text-white">رمز للوحدة</h4>
                  <p className="text-neutral-400 mt-1">كانت حفلاتها الشهرية مناسبة جامعة للشعوب العربية من المحيط إلى الخليج، تتوقف فيها الشوارع للاستماع.
</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-white/10 rounded-full"><Award className="w-6 h-6 text-cyan-400" /></div>
                <div>
                  <h4 className="font-bold text-xl text-white">تقدير عالمي</h4>
                  <p className="text-neutral-400 mt-1">حصلت على أرفع الأوسمة والنياشين من ملوك ورؤساء الدول العربية، واعتُبرت "هرمًا رابعًا" لمصر.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1598488628373-358079a32669?q=80&w=1964&auto=format&fit=crop" 
              alt="أم كلثوم" 
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
