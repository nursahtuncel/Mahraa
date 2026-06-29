import React from 'react';
import { DARK, LIGHT } from '../data/themes';

interface MarqueeProps {
  dark: boolean;
}

export const Marquee: React.FC<MarqueeProps> = ({ dark }) => {
  const t = dark ? DARK : LIGHT;
  const items = ["El Yapımı","Zamansız Tasarım","Özenle Üretilmiş","Sizi Yansıtan Parçalar","Dubai'de Tasarlandı","Dünyaya Giydirildi"];
  const doubled = [...items, ...items];
  return (
    <section style={{ overflow:"hidden", borderTop:`1px solid ${t.border}`, borderBottom:`1px solid ${t.border}`, background:t.surface, padding:"18px 0" }}>
      <div style={{ display:"flex", animation:"marqueeScroll 28s linear infinite", whiteSpace:"nowrap" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ display:"inline-flex", alignItems:"center", gap:20, marginRight:20 }}>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1rem", letterSpacing:"3px", textTransform:"uppercase", color:t.accent2, fontStyle:"italic", fontWeight:300 }}>{item}</span>
            <span style={{ color:t.accent, fontSize:".65rem" }}>✦</span>
          </span>
        ))}
      </div>
    </section>
  );
};
