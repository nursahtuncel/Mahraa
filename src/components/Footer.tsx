import React from 'react';
import { DARK, LIGHT } from '../data/themes';
import { WP_LINK } from '../data/products';
import { WaIcon, IgIcon, TkIcon } from './Icons';
import { scrollTo } from '../utils/scroll';

interface FooterProps {
  dark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ dark }) => {
  const t = dark ? DARK : LIGHT;
  return (
    <footer style={{ background: dark ? "#060606" : "#2A2420", borderTop: `1px solid ${t.border}`, padding: "60px 24px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 300, letterSpacing: 10, color: "#C9A96E", marginBottom: 20 }}>MAHRAA</div>
            <p style={{ color: "#9A8F86", fontSize: ".88rem", lineHeight: 1.8, maxWidth: 300, marginBottom: 28 }}>Dubai merkezli el yapımı lüks abaya & kimono markası. Zamansız tasarımlar, ince işçilik.</p>
            <div style={{ display: "flex", gap: 14 }}>
              {[
                { href: WP_LINK, label: "WhatsApp", icon: <WaIcon /> },
                { href: "https://instagram.com/mahraa", label: "Instagram", icon: <IgIcon /> },
                { href: "https://tiktok.com/@mahraa", label: "TikTok", icon: <TkIcon /> },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    border: "1px solid rgba(201,169,110,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#7A6E68",
                    transition: "all .3s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "#C9A96E";
                    e.currentTarget.style.color = "#C9A96E";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(201,169,110,.2)";
                    e.currentTarget.style.color = "#7A6E68";
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: ".65rem", letterSpacing: "2px", textTransform: "uppercase", color: "#C9A96E", marginBottom: 20 }}>Hızlı Bağlantılar</h4>
            {[
              ["Ana Sayfa", "hero"],
              ["Mağaza", "shop"],
              ["Hakkımızda", "about"],
              ["İletişim", "contact"],
            ].map(([l, id]) => (
              <a
                key={l}
                href={`#${id}`}
                onClick={e => {
                  e.preventDefault();
                  scrollTo(id);
                }}
                style={{ display: "block", color: "#9A8F86", fontSize: ".85rem", marginBottom: 12, transition: "color .3s" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#C9A96E"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "#9A8F86"; }}
              >
                {l}
              </a>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: ".65rem", letterSpacing: "2px", textTransform: "uppercase", color: "#C9A96E", marginBottom: 20 }}>Kanallarımız</h4>
            {[
              ["WhatsApp", WP_LINK],
              ["Instagram", "https://instagram.com/mahraa"],
              ["TikTok", "https://tiktok.com/@mahraa"],
            ].map(([l, h]) => (
              <a
                key={l}
                href={h}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "block", color: "#9A8F86", fontSize: ".85rem", marginBottom: 12, transition: "color .3s" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#C9A96E"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "#9A8F86"; }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(201,169,110,.1)", paddingTop: 24, textAlign: "center", color: "#5A5450", fontSize: ".72rem", letterSpacing: "1px" }}>
          © 2026 MAHRAA. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
};
