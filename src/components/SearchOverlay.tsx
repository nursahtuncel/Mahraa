import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { DARK, LIGHT } from '../data/themes';
import { PRODUCTS } from '../data/products';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onOpen: (product: Product) => void;
  dark: boolean;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  onClose,
  onOpen,
  dark,
}) => {
  const t = dark ? DARK : LIGHT;
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQ("");
      const timer = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const results = q.length >= 2 ? PRODUCTS.filter(p => p.name.toLowerCase().includes(q.toLowerCase())) : [];

  return (
    <div
      className={`search-overlay-bg ${open ? "open" : ""}`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 4000,
        background: dark ? "rgba(10,10,10,.96)" : "rgba(240,234,224,.96)",
        backdropFilter: "blur(24px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "15vh",
        paddingLeft: 24,
        paddingRight: 24,
        paddingBottom: 24,
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <button onClick={onClose} style={{ position: "absolute", top: 24, right: 24, color: t.text, fontSize: "1.3rem" }}>✕</button>
      <div style={{ width: "100%", maxWidth: 560 }}>
        <div style={{ borderBottom: `1px solid ${t.accent}`, marginBottom: 32 }}>
          <input
            ref={inputRef}
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Ürün ara..."
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              outline: "none",
              color: t.text,
              fontSize: "1.3rem",
              padding: "8px 0",
              fontFamily: "'Cormorant Garamond',serif",
              letterSpacing: 1,
            }}
          />
        </div>
        {q.length >= 2 && results.length === 0 && <p style={{ color: t.muted, fontSize: ".88rem" }}>Sonuç bulunamadı</p>}
        {results.map(p => (
          <div
            key={p.id}
            onClick={() => {
              onOpen(p);
              onClose();
            }}
            style={{ display: "flex", gap: 14, marginBottom: 14, cursor: "pointer", padding: 10, transition: "background .2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = t.surface; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >
            <img src={p.images[0]} alt={p.name} style={{ width: 56, height: 68, objectFit: "cover" }} />
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.05rem", marginBottom: 4, color: t.text }}>{p.name}</div>
              <div style={{ color: t.accent, fontSize: ".9rem" }}>₺{p.price.toLocaleString("tr-TR")}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
