import React, { useState, useEffect } from 'react';

export const SplashScreen: React.FC = () => {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 2900);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"#0A0A0A", zIndex:9999, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", animation:"splashFade 2.9s ease forwards", pointerEvents:"none" }}>
      <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"3rem", fontWeight:300, letterSpacing:"14px", textTransform:"uppercase", background:"linear-gradient(90deg,#B8935A,#C9A96E,#F5E6B8,#FFFAE0,#F5E6B8,#C9A96E,#B8935A)", backgroundSize:"300% 100%", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", animation:"logoShimmer 3s ease-in-out infinite" }}>MAHRAA</div>
      <div style={{ width:60, height:1, background:"#C9A96E", margin:"20px 0", opacity:.6 }} />
      <div style={{ fontFamily:"'Jost',sans-serif", fontSize:".72rem", letterSpacing:"5px", color:"#C9A96E", opacity:.7, textTransform:"uppercase" }}>Timeless Elegance</div>
    </div>
  );
};
