import { useState } from "react";

export default function SkeletonImage({ src, alt, className }){
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={"relative overflow-hidden rounded-xl " + (className||'')}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700" />}
      <img src={src} alt={alt} loading="lazy" onLoad={()=>setLoaded(true)} className={"w-full h-full object-cover transition-opacity " + (loaded ? "opacity-100":"opacity-0")} />
    </div>
  )
}
