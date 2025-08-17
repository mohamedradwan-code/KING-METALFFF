import { motion } from "framer-motion";
import SkeletonImage from "../components/SkeletonImage.jsx";

const items = [
  {title:'أبواب مصفحة', img:'/images/door1.svg', desc:'أبواب أمان بلمسة معدنية فاخرة.'},
  {title:'شبابيك ألوميتال', img:'/images/window1.svg', desc:'عزل ممتاز وتصميم عصري.'},
  {title:'مطابخ ألوميتال', img:'/images/kitchen1.svg', desc:'تحمل عالي ولمعان يدوم.'},
];

export default function Products(){
  return (
    <section id="products" className="section">
      <div className="mx-auto max-w-6xl">
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-3xl md:text-4xl font-bold gold-text">منتجاتنا</motion.h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {items.map((it,i)=>(
            <motion.div key={it.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5, delay:.1*i}} className="card">
              <SkeletonImage src={it.img} alt={it.title} className="h-48"/>
              <h3 className="mt-4 text-xl font-semibold gold-text">{it.title}</h3>
              <p className="text-gray-300 mt-2">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
