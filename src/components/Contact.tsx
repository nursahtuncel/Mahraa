import React, { useState, useEffect, useRef } from 'react';
import { DARK, LIGHT } from '../data/themes';
import { WP_LINK } from '../data/products';
import { WaIcon, IgIcon, TkIcon } from './Icons';

interface ContactProps {
  dark: boolean;
}

export const Contact: React.FC<ContactProps> = ({ dark }) => {
  const t = dark ? DARK : LIGHT;
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const channels = [
    { label: "WhatsApp", sub: "Hızlı destek & sipariş", href: WP_LINK, icon: <WaIcon size={32} />, color: "#25D366" },
    { label: "Instagram", sub: "Koleksiyonları keşfet", href: "https://instagram.com/mahraa", icon: <IgIcon size={32} />, color: "#E1306C" },
    { label: "TikTok", sub: "Sahne arkası & lookbook", href: "https://tiktok.com/@mahraa", icon: <TkIcon size={32} />, color: dark ? "#fff" : "#1A1410" },
  ];

  return (
    <section id="contact" ref={ref} style={{ padding: "100px 24px", background: dark ? t.surface : t.surface2, borderTop: `1px solid ${t.border}` }}>
      <div
        className="reveal-elem"
        style={
          visible
            ? { opacity: 1, transform: "translateY(0)", maxWidth: 900, margin: "0 auto", textAlign: "center" }
            : { maxWidth: 900, margin: "0 auto", textAlign: "center" }
        }
      >
        <p style={{ fontSize: ".65rem", letterSpacing: "4px", textTransform: "uppercase", color: t.accent, marginBottom: 16 }}>✦ İletişim</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: 2, marginBottom: 16, color: t.text }}>Bize Ulaşın</h2>
        <p style={{ color: t.muted, fontSize: ".92rem", lineHeight: 1.8, maxWidth: 500, margin: "0 auto 52px" }}>Sorularınız, özel sipariş talepleriniz veya beden danışmanlığı için istediğiniz kanaldan bize yazın.</p>
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {channels.map(ch => (
            <a
              key={ch.label}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                padding: "40px 20px",
                border: `1px solid ${t.border}`,
                background: t.bg,
                transition: "all .4s",
                textDecoration: "none",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = ch.color;
                e.currentTarget.style.boxShadow = `0 0 30px ${ch.color}25`;
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = t.border;
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span style={{ color: ch.color }}>{ch.icon}</span>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", fontWeight: 400, letterSpacing: 1, marginBottom: 6, color: t.text }}>{ch.label}</div>
                <div style={{ fontSize: ".7rem", letterSpacing: "1px", color: t.muted, textTransform: "uppercase" }}>{ch.sub}</div>
              </div>
              <span style={{ fontSize: ".68rem", letterSpacing: "2px", textTransform: "uppercase", color: t.accent }}>Yaz →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
