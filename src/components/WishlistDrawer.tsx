import React from 'react';
import { Product } from '../types';
import { DARK, LIGHT } from '../data/themes';

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemove: (id: number) => void;
  onOpen: (product: Product) => void;
  dark: boolean;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  onClose,
  wishlist,
  onRemove,
  onOpen,
  dark,
}) => {
  const t = dark ? DARK : LIGHT;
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
        className={`wish-drawer-inner ${open ? "open" : ""}`}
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
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.35rem", fontWeight: 400, color: t.text }}>Favorilerim</span>
          <button onClick={onClose} style={{ color: t.text, fontSize: "1.1rem" }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 26px" }}>
          {wishlist.length === 0 ? (
            <div style={{ textAlign: "center", color: t.muted, paddingTop: 60 }}>
              <div style={{ fontSize: "2rem", marginBottom: 14 }}>♡</div>
              <p style={{ fontSize: ".88rem" }}>Henüz favori ürün eklemediniz</p>
            </div>
          ) : (
            wishlist.map(item => (
              <div
                key={item.id}
                style={{ display: "flex", gap: 14, marginBottom: 22, paddingBottom: 22, borderBottom: `1px solid ${t.border}`, cursor: "pointer" }}
                onClick={() => {
                  onOpen(item);
                  onClose();
                }}
              >
                <img src={item.images[0]} alt={item.name} style={{ width: 68, height: 84, objectFit: "cover", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: ".98rem", marginBottom: 4, color: t.text }}>{item.name}</div>
                  <div style={{ color: t.accent, fontFamily: "'Cormorant Garamond',serif" }}>₺{item.price.toLocaleString("tr-TR")}</div>
                </div>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    onRemove(item.id);
                  }}
                  style={{ color: t.muted, alignSelf: "flex-start", fontSize: ".82rem" }}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};
