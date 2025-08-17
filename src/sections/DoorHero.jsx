import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function DoorHero(){
  const [opened, setOpened] = useState(false);
  // open after short delay
  useEffect(()=>{
    const t = setTimeout(()=>setOpened(true), 1000);
    return ()=>clearTimeout(t);
  },[]);

  const { scrollYProgress } = useScroll();
  const xLeft = useTransform(scrollYProgress, [0, 0.2], [0, -800]);
  const xRight = useTransform(scrollYProgress, [0, 0.2], [0, 800]);

  return (
    <section id="home" className="relative h-screen w-full metal-bg flex items-center justify-center overflow-hidden">
      {/* background texture */}
      <img src="/images/door.svg" alt="steel door" className="absolute inset-0 w-full h-full object-cover opacity-50" />
      
      {/* Door panels */}
      <motion.div
        className="absolute left-0 top-0 h-full w-1/2 border-r border-white/10 bg-black/60 flex items-center justify-center"
        initial={{ x: 0 }}
        animate={{ x: opened ? "-100%" : 0 }}
        transition={{ duration: 1.6, ease: [0.2,0.8,0.2,1] }}
        style={{ x: xLeft }}
      >
        <div className="select-none font-display tracking-widest text-4xl md:text-6xl gold-text">KING</div>
      </motion.div>
      <motion.div
        className="absolute right-0 top-0 h-full w-1/2 border-l border-white/10 bg-black/60 flex items-center justify-center"
        initial={{ x: 0 }}
        animate={{ x: opened ? "100%" : 0 }}
        transition={{ duration: 1.6, ease: [0.2,0.8,0.2,1] }}
        style={{ x: xRight }}
      >
        <div className="select-none font-display tracking-widest text-4xl md:text-6xl gold-text">METAL</div>
      </motion.div>

      {/* Center title behind the door */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold gold-text drop-shadow-lg">KING METAL</h1>
        <p className="mt-3 text-gray-300">ملوك الألوميتال في مصر</p>
        <a href="#about" className="inline-block mt-8 px-6 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition shine">ادخل</a>
      </div>

      <div className="absolute bottom-6 z-10 animate-bounce text-sm text-gray-400">اسحب لتفتح البوابة ↓</div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black pointer-events-none" />
    </section>
  )
}
