import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { DARK, LIGHT } from '../data/themes';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

interface ShopProps {
  dark: boolean;
  onOpen: (product: Product) => void;
  wishlist: Product[];
  onWish: (product: Product) => void;
}

export const Shop: React.FC<ShopProps> = ({
  dark,
  onOpen,
  wishlist,
  onWish,
}) => {
  const t = dark ? DARK : LIGHT;
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true);
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const scroll = (dir: number) => {
    const el = document.getElementById("products-track");
    if (el) el.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  const ArrowBtn: React.FC<{ dir: number }> = ({ dir }) => (
    <button
      onClick={() => scroll(dir)}
      style={{
        width: 46,
        height: 46,
        border: `1px solid ${t.border}`,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: t.text,
        background: t.surface,
        flexShrink: 0,
        transition: "all .3s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = t.accent;
        e.currentTarget.style.color = t.accent;
        e.currentTarget.style.background = t.surface2;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = t.border;
        e.currentTarget.style.color = t.text;
        e.currentTarget.style.background = t.surface;
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}>
        <path strokeLinecap="round" strokeLinejoin="round" d={dir === -1 ? "M15.75 19.5L8.25 12l7.5-7.5" : "M8.25 4.5l7.5 7.5-7.5 7.5"} />
      </svg>
    </button>
  );

  return (
    <section id="shop" ref={ref} style={{ padding: "80px 0", background: dark ? "linear-gradient(180deg,#0A0A0A 0%,#0E0C0A 50%,#0A0A0A 100%)" : t.bg }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px" }}>
        <div
          className="reveal-elem"
          style={
            visible
              ? { opacity: 1, transform: "translateY(0)", display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 48 }
              : { display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 48 }
          }
        >
          <div>
            <p style={{ fontSize: ".65rem", letterSpacing: "4px", textTransform: "uppercase", color: t.accent, marginBottom: 12 }}>✦ Koleksiyon</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: 2, color: t.text }}>Tüm Ürünler</h2>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <ArrowBtn dir={-1} />
            <ArrowBtn dir={1} />
          </div>
        </div>
        <div id="products-track" style={{ display: "flex", gap: 22, overflowX: "auto", paddingBottom: 12, scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {PRODUCTS.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              dark={dark}
              onOpen={onOpen}
              wished={wishlist.some(w => w.id === p.id)}
              onWish={onWish}
            />
          ))}
        </div>
        <style>{`#products-track::-webkit-scrollbar{display:none}`}</style>
      </div>
    </section>
  );
};
