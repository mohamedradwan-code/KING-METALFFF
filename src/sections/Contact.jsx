import { motion } from "framer-motion";

export default function Contact(){
  return (
    <section id="contact" className="section">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-8 items-start">
        <div>
          <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-3xl md:text-4xl font-bold gold-text">تواصل معنا</motion.h2>
          <p className="mt-3 text-gray-300">للاستفسارات والطلبات.</p>
          <div className="mt-6 space-y-3">
            <a className="block nav-link border border-white/10 inline-flex items-center gap-2 shine" href="mailto:info@kingmetal.com">✉️ info@kingmetal.com</a>
            <a className="block nav-link border border-white/10 inline-flex items-center gap-2 shine" href="https://wa.me/201000000000" target="_blank" rel="noreferrer">🟢 WhatsApp</a>
          </div>
        </div>
        <form onSubmit={(e)=>e.preventDefault()} className="card">
          <label className="block text-sm text-gray-300">الاسم</label>
          <input className="w-full mt-1 rounded-lg bg-black/40 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-500/50" placeholder="اسمك"/>
          <label className="block text-sm text-gray-300 mt-4">الإيميل</label>
          <input type="email" className="w-full mt-1 rounded-lg bg-black/40 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-500/50" placeholder="email@example.com"/>
          <label className="block text-sm text-gray-300 mt-4">الرسالة</label>
          <textarea rows="5" className="w-full mt-1 rounded-lg bg-black/40 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-500/50" placeholder="اكتب رسالتك هنا"></textarea>
          <button className="mt-4 px-5 py-2 rounded-xl border border-yellow-600/60 bg-yellow-500/10 hover:bg-yellow-500/20 transition gold-text shine">إرسال</button>
        </form>
      </div>
    </section>
  )
}
