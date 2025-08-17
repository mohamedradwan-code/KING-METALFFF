import { useState } from "react";
import { motion } from "framer-motion";
import SkeletonImage from "../components/SkeletonImage.jsx";
import Lightbox from "../components/Lightbox.jsx";

const images = ['/images/gate1.svg','/images/window2.svg','/images/kitchen2.svg','/images/door1.svg','/images/window1.svg','/images/kitchen1.svg'];

export default function Gallery(){
  const [active, setActive] = useState(null);
  return (
    <section id="gallery" className="section metal-bg">
      <div className="mx-auto max-w-6xl">
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-3xl md:text-4xl font-bold gold-text">المعرض</motion.h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
          {images.map((src, i)=>(
            <motion.button key={src} onClick={()=>setActive(src)} initial={{opacity:0, y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4, delay:.05*i}} className="text-left">
              <SkeletonImage src={src} alt={`gallery-${i}`} className="h-48" />
            </motion.button>
          ))}
        </div>
      </div>
      <Lightbox open={!!active} src={active||''} alt="gallery" onClose={()=>setActive(null)} />
    </section>
  )
}
