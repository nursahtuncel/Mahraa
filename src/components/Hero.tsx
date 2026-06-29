import React, { useState, useEffect } from 'react';
import { scrollTo } from '../utils/scroll';

const HERO_SLIDES = [
  { img:"https://images.unsplash.com/photo-1594938298603-c8148c4b4c3e?w=1600&q=80", subtitle:"✦ Exclusive Collection 2026 ✦", title:"Zamansız Zarafet", cta:"Koleksiyonu Keşfet", target:"shop" },
  { img:"https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=1600&q=80", subtitle:"✦ Handcrafted with Love ✦", title:"Her Dikiş Bir Hikaye", cta:"Mağazayı Gez", target:"shop" },
];

export const Hero: React.FC = () => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const int = setInterval(() => setActive(a => (a + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(int);
  }, []);

  return (
    <section id="hero" style={{ position:"relative", width:"100%", height:"92vh", minHeight:560, overflow:"hidden" }}>
      {HERO_SLIDES.map((s, i) => (
        <div key={i} style={{ position:"absolute", inset:0, opacity: active === i ? 1 : 0, transition:"opacity 1.4s ease" }}>
          <img src={s.img} alt={s.title} style={{ width:"100%", height:"100%", objectFit:"cover", animation:"heroZoom 12s ease alternate infinite" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,rgba(0,0,0,.4) 0%,rgba(0,0,0,.15) 40%,rgba(0,0,0,.72) 100%)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", color:"#fff", padding:24 }}>
            {active === i && (
              <>
                <p style={{ fontFamily:"'Jost',sans-serif", fontSize:".76rem", letterSpacing:"5px", textTransform:"uppercase", marginBottom:20, fontWeight:300, animation:"fadeUp .9s .4s both" }}>{s.subtitle}</p>
                <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(2.8rem,6vw,5.5rem)", fontWeight:300, letterSpacing:4, marginBottom:32, lineHeight:1.15, animation:"fadeUp .9s .6s both", textShadow:"0 2px 40px rgba(0,0,0,.25)" }}>{s.title}</h1>
                <button
                  onClick={() => scrollTo(s.target)}
                  style={{ display:"inline-block", padding:"16px 52px", border:"1px solid #C9A96E", color:"#C9A96E", background:"transparent", fontSize:".72rem", letterSpacing:"3.5px", textTransform:"uppercase", animation:"fadeUp .9s .8s both", transition:"all .4s", cursor:"pointer" }}
                  onMouseEnter={e => { e.currentTarget.style.background="#C9A96E"; e.currentTarget.style.color="#0A0A0A"; e.currentTarget.style.boxShadow="0 0 40px rgba(201,169,110,.4)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#C9A96E"; e.currentTarget.style.boxShadow="none"; }}>
                  {s.cta}
                </button>
              </>
            )}
          </div>
        </div>
      ))}
      {/* Dots */}
      <div style={{ position:"absolute", bottom:36, left:"50%", transform:"translateX(-50%)", display:"flex", gap:12, zIndex:10 }}>
        {HERO_SLIDES.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} style={{ width: active===i ? 48 : 32, height:3, background: active===i ? "#C9A96E" : "rgba(255,255,255,.35)", borderRadius:2, transition:"all .4s" }} />
        ))}
      </div>
    </section>
  );
};
