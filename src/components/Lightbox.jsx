import { useEffect } from "react";
export default function Lightbox({ open, src, alt, onClose }){
  useEffect(()=>{
    const h = (e)=> e.key==='Escape' && onClose();
    document.addEventListener('keydown', h);
    return ()=>document.removeEventListener('keydown', h);
  },[onClose]);
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
      <img src={src} alt={alt} className="max-w-full max-h-full rounded-2xl border border-white/10" />
    </div>
  )
}
