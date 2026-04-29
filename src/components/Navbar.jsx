
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Music, Menu, X } from 'lucide-react';

const navLinks = [
  { title: "الرئيسية", href: "/" },
  { title: "السيرة الذاتية", href: "/biography" },
  { title: "أغاني خالدة", href: "/discography" },
  { title: "إرثها", href: "/legacy" },
  { title: "معرض الصور", href: "/gallery" },
  { title: "سجل الزوار", href: "/guestbook" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <NavLink to="/" className="flex items-center space-x-2 rtl:space-x-reverse text-xl font-bold">
              <Music className="w-8 h-8 text-fuchsia-400" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">كوكب الشرق</span>
            </NavLink>
          </div>

          <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "bg-white text-black"
                      : "text-neutral-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {link.title}
              </NavLink>
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 ${
                    isActive
                      ? "bg-white text-black"
                      : "text-neutral-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {link.title}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
