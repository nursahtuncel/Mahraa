import React from 'react';
import { CartItem } from '../types';
import { DARK, LIGHT } from '../data/themes';
import { WP_LINK } from '../data/products';
import { WaIcon, IgIcon, TkIcon } from './Icons';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: number, size: string) => void;
  dark: boolean;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  cart,
  onRemove,
  dark,
}) => {
  const t = dark ? DARK : LIGHT;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const channels = [
    { label: "WhatsApp ile Sipariş Ver", href: WP_LINK, icon: <WaIcon />, color: "#25D366" },
    { label: "Instagram'dan Ulaş", href: "https://instagram.com/mahraa", icon: <IgIcon />, color: "#E1306C" },
    { label: "TikTok'tan Mesaj At", href: "https://tiktok.com/@mahraa", icon: <TkIcon />, color: dark ? "#fff" : t.text },
  ];

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 3500,
          background: "rgba(0,0,0,.5)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transition: "opacity .4s",
        }}
      />
      <div
        className={`cart-drawer-inner ${open ? "open" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(420px, 100vw)",
          background: t.bg,
          borderLeft: `1px solid ${t.border}`,
          zIndex: 3600,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 26px", borderBottom: `1px solid ${t.border}` }}>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.35rem", fontWeight: 400, color: t.text }}>Sepetiniz</span>
          <button onClick={onClose} style={{ color: t.text, fontSize: "1.1rem" }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 26px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", color: t.muted, paddingTop: 60 }}>
              <div style={{ fontSize: "2rem", marginBottom: 14 }}>🛒</div>
              <p style={{ fontSize: ".88rem" }}>Sepetiniz boş</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={`${item.id}-${item.size}`} style={{ display: "flex", gap: 14, marginBottom: 22, paddingBottom: 22, borderBottom: `1px solid ${t.border}` }}>
                <img src={item.images[0]} alt={item.name} style={{ width: 68, height: 84, objectFit: "cover", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: ".98rem", marginBottom: 4, color: t.text }}>{item.name}</div>
                  <div style={{ fontSize: ".7rem", color: t.muted, marginBottom: 6 }}>Beden: {item.size}</div>
                  <div style={{ color: t.accent, fontFamily: "'Cormorant Garamond',serif" }}>₺{item.price.toLocaleString("tr-TR")} (x{item.qty})</div>
                </div>
                <button onClick={() => onRemove(item.id, item.size)} style={{ color: t.muted, alignSelf: "flex-start", fontSize: ".82rem" }}>✕</button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: "18px 26px", borderTop: `1px solid ${t.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: ".75rem", letterSpacing: "1px", textTransform: "uppercase", color: t.muted }}>Toplam</span>
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", color: t.accent }}>₺{total.toLocaleString("tr-TR")}</span>
            </div>
            <p style={{ fontSize: ".73rem", color: t.muted, marginBottom: 14, lineHeight: 1.6, textAlign: "center" }}>Siparişi tamamlamak için kanallarımızdan bize ulaşın:</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {channels.map(ch => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 11,
                    padding: "12px 14px",
                    border: `1px solid ${t.border}`,
                    background: t.surface,
                    fontSize: ".76rem",
                    letterSpacing: "1px",
                    color: t.text,
                    transition: "all .3s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = ch.color;
                    e.currentTarget.style.color = ch.color;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = t.border;
                    e.currentTarget.style.color = t.text;
                  }}
                >
                  <span style={{ color: ch.color }}>{ch.icon}</span>
                  {ch.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
