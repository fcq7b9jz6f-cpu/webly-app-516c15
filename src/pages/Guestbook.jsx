import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { Send } from 'lucide-react';

export default function Guestbook() {
  const [messages, setMessages] = useState([
    { name: "أحمد محمد", message: "صوت لا يتكرر، رحم الله الست." },
    { name: "سارة محمود", message: "الأطلال هي أعظم عمل غنائي في التاريخ." }
  ]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if(name && msg) {
        setMessages([{name, message: msg}, ...messages]);
        setName("");
        setMsg("");
    }
  };

  return (
    <div className="bg-black min-h-screen">
      <PageHeader 
        title="سجل" 
        gradientText="الزوار"
        subtitle="اترك رسالة تعبر فيها عن حبك لفن أم كلثوم."
      />
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <form onSubmit={handleSubmit} className="bg-neutral-900 p-8 rounded-3xl border border-white/10 mb-12">
          <div className="mb-4">
            <label className="block text-white mb-2">الاسم</label>
            <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:border-fuchsia-500 outline-none" 
            />
          </div>
          <div className="mb-6">
            <label className="block text-white mb-2">الرسالة</label>
            <textarea 
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                rows="4" 
                className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:border-fuchsia-500 outline-none"
            ></textarea>
          </div>
          <button className="w-full py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-xl font-bold flex items-center justify-center gap-2">
            إرسال <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="space-y-4">
          {messages.map((m, i) => (
            <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-2xl">
              <h4 className="font-bold text-fuchsia-400 mb-2">{m.name}</h4>
              <p className="text-neutral-300">{m.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
