import { motion } from "framer-motion";

export default function About(){
  return (
    <section id="about" className="section metal-bg">
      <div className="mx-auto max-w-6xl">
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.6}} className="text-3xl md:text-4xl font-bold gold-text">من نحن</motion.h2>
        <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7, delay:.1}} className="mt-4 text-gray-300 leading-8">
          شركة KING METAL متخصصة في أعمال الألوميتال المتكاملة: أبواب مصفحة، شبابيك، مطابخ ألمنيوم.
          نضمن لك جودة التصنيع، تشطيبات معدنية فاخرة، وخدمة ما بعد البيع.
        </motion.p>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {['تصميم','تصنيع','صيانة'].map((t,i)=>(
            <motion.div key={t} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5, delay:.1*i}} className="card">
              <h3 className="text-xl font-semibold gold-text">{t}</h3>
              <p className="text-gray-300 mt-2">حلول احترافية بمعايير عالية ولمسات معدنية فخمة.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
