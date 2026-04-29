
import React from 'react';
import { Music, Twitter, Instagram, Facebook } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start">
             <div className="flex items-center space-x-2 rtl:space-x-reverse text-xl font-bold">
              <Music className="w-8 h-8 text-fuchsia-400" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">كوكب الشرق</span>
            </div>
            <p className="text-neutral-400 mt-4 text-center md:text-right">موقع توثيقي مهدى لسيدة الغناء العربي.</p>
             <div className="flex space-x-4 rtl:space-x-reverse mt-6">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors"><Twitter /></a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors"><Facebook /></a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors"><Instagram /></a>
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-neutral-200 tracking-wider uppercase">الصفحات</h3>
              <ul className="mt-4 space-y-2">
                <li><NavLink to="/" className="text-base text-neutral-400 hover:text-white">الرئيسية</NavLink></li>
                <li><NavLink to="/biography" className="text-base text-neutral-400 hover:text-white">السيرة الذاتية</NavLink></li>
                <li><NavLink to="/discography" className="text-base text-neutral-400 hover:text-white">أغاني خالدة</NavLink></li>
              </ul>
            </div>
             <div>
              <h3 className="text-sm font-semibold text-neutral-200 tracking-wider uppercase">المزيد</h3>
              <ul className="mt-4 space-y-2">
                <li><NavLink to="/legacy" className="text-base text-neutral-400 hover:text-white">إرثها</NavLink></li>
                <li><NavLink to="/gallery" className="text-base text-neutral-400 hover:text-white">معرض الصور</NavLink></li>
                <li><NavLink to="/guestbook" className="text-base text-neutral-400 hover:text-white">سجل الزوار</NavLink></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-200 tracking-wider uppercase">قانوني</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-base text-neutral-400 hover:text-white">سياسة الخصوصية</a></li>
                <li><a href="#" className="text-base text-neutral-400 hover:text-white">شروط الاستخدام</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-neutral-500">
          <p>&copy; {year} كوكب الشرق. كل الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
