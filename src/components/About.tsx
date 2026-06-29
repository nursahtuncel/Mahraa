import React, { useState, useEffect, useRef } from 'react';
import { DARK, LIGHT } from '../data/themes';

interface AboutProps {
  dark: boolean;
}

export const About: React.FC<AboutProps> = ({ dark }) => {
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

  return (
    <section id="about" ref={ref} style={{ padding: "100px 24px", background: dark ? "#0A0A0A" : t.surface }}>
      <div
        className="reveal-elem"
        style={
          visible
            ? { opacity: 1, transform: "translateY(0)", maxWidth: 1000, margin: "0 auto" }
            : { maxWidth: 1000, margin: "0 auto" }
        }
      >
        <p style={{ fontSize: ".65rem", letterSpacing: "4px", textTransform: "uppercase", color: t.accent, marginBottom: 16, textAlign: "center" }}>✦ Hakkımızda</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 300, letterSpacing: 2, marginBottom: 48, textAlign: "center", lineHeight: 1.3, color: t.text }}>
          Dubai'den Dünyaya,<br />
          <em style={{ fontStyle: "italic" }}>El Yapımı Zarafet</em>
        </h2>
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <img
              src="https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=700&q=80"
              alt="MAHRAA Atölyesi"
              style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", border: `1px solid ${t.border}` }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <p style={{ lineHeight: 1.9, color: t.muted, fontSize: ".95rem" }}>
              MAHRAA, Dubai'nin en ince zanaatkâr geleneğinden ilham alarak doğdu. Her parçamız, usta ellerin haftalar hatta aylarca süren özenli çalışmasının ürünü.
            </p>
            <p style={{ lineHeight: 1.9, color: t.muted, fontSize: ".95rem" }}>
              Premium ipekler, el işlemeli dantellar ve seçkin kumaşlarla hayata gelen her abaya ve kimono, giyen kişiyi varoluşun kalbine taşır. Bu, sadece bir giysi değil — bir ifadedir.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 8 }}>
              {[
                ["2019", "Kuruluş yılı"],
                ["7+", "Özel koleksiyon"],
                ["100%", "El yapımı üretim"],
                ["30+", "Ülkeye ulaştı"],
              ].map(([n, l]) => (
                <div key={n}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", fontWeight: 300, color: t.accent }}>{n}</div>
                  <div style={{ fontSize: ".7rem", letterSpacing: "2px", textTransform: "uppercase", color: t.muted }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
