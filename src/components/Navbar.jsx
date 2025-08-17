import { motion } from "framer-motion";

export default function Navbar() {
  const items = [
    {href:"#home", label:"Home"},
    {href:"#about", label:"About"},
    {href:"#products", label:"Products"},
    {href:"#gallery", label:"Gallery"},
    {href:"#contact", label:"Contact"},
  ];
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-3 inset-x-0 z-40"
    >
      <div className="mx-auto max-w-6xl bg-black/50 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-2 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display font-bold text-xl gold-text shine">
          <img src="/images/favicon.svg" className="w-7 h-7" alt="KM"/>
          KING METAL
        </a>
        <div className="hidden md:flex gap-1">
          {items.map(i => (
            <a key={i.href} href={i.href} className="nav-link">{i.label}</a>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}
