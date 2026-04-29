import React from 'react';
import PageHeader from '../components/PageHeader';
import LegacyHighlight from '../components/LegacyHighlight';
import { motion } from 'framer-motion';

export default function Legacy() {
  return (
    <div className="bg-black">
      <PageHeader 
        title="الإرث" 
        gradientText="الخالد"
        subtitle="أم كلثوم لم تغادرنا، بل بقيت حية في وجدان كل عربي يتذوق الفن الأصيل."
      />
      <LegacyHighlight />
      <section className="py-24 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-8">متحف أم كلثوم</h2>
            <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                يقع متحف أم كلثوم في منطقة الروضة بالمنيل في القاهرة، ويحتوي على مقتنياتها الشخصية، من فساتينها الشهيرة، ونظاراتها، والبروش الذي كانت ترتديه، بالإضافة إلى تسجيلات نادرة ومخطوطات لأشهر أغانيها.
            </p>
            <div className="rounded-3xl overflow-hidden h-80">
                <img src="https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover" alt="Museum" />
            </div>
        </div>
      </section>
    </div>
  );
}
