import React from 'react';
import { NavLink } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-9xl font-black text-white/10 absolute">404</h1>
      <div className="relative z-10">
        <h2 className="text-4xl font-bold text-white mb-4">عذرًا، هذه الصفحة غير موجودة</h2>
        <p className="text-neutral-400 mb-8 max-w-md mx-auto">
          الرابط الذي تحاول الوصول إليه ربما تم نقله أو حذفه. يمكنك العودة للاستمتاع بروائع كوكب الشرق.
        </p>
        <NavLink 
          to="/" 
          className="px-8 py-3 bg-fuchsia-500 text-white rounded-full font-bold hover:bg-fuchsia-600 transition-colors"
        >
          العودة للرئيسية
        </NavLink>
      </div>
    </div>
  );
}
