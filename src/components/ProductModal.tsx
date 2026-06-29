import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { DARK, LIGHT } from '../data/themes';
import { SIZES } from '../data/products';
import { HeartIcon } from './Icons';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  dark: boolean;
  onAddCart: (product: Product, size: string) => void;
  onWish: (product: Product) => void;
  wished: boolean;
  showToast: (msg: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  dark,
  onAddCart,
  onWish,
  wished,
  showToast,
}) => {
  const t = dark ? DARK : LIGHT;
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImg(0);
      setSelectedSize("M");
      const timer = setTimeout(() => setOpen(true), 10);
      document.body.style.overflow = "hidden";
      return () => clearTimeout(timer);
    } else {
      setOpen(false);
      document.body.style.overflow = "";
    }
  }, [product]);

  if (!product && !open) return null;

  const handleClose = () => {
    setOpen(false);
    setTimeout(onClose, 350);
  };

  return (
    <div
      className={`product-modal-overlay-bg ${open ? "open" : ""}`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 3000,
        background: "rgba(0,0,0,.78)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
      onClick={e => e.target === e.currentTarget && handleClose()}
    >
      <div
        className={`product-modal-box ${open ? "open" : ""}`}
        style={{
          background: t.bg,
          border: `1px solid ${t.border}`,
          maxWidth: 960,
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
        }}
      >
        <button
          onClick={handleClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            zIndex: 10,
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: t.surface,
            color: t.text,
            fontSize: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ✕
        </button>

        <div className="modal-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          {/* Gallery */}
          <div style={{ background: t.surface2 }}>
            <div style={{ aspectRatio: "3/4", overflow: "hidden" }}>
              <img
                src={product?.images[selectedImg]}
                alt={product?.name}
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "opacity .3s" }}
              />
            </div>
            <div style={{ display: "flex", gap: 8, padding: "12px 14px" }}>
              {product?.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  style={{
                    width: 64,
                    height: 64,
                    overflow: "hidden",
                    border: `2px solid ${selectedImg === i ? t.accent : t.border}`,
                    flexShrink: 0,
                    transition: "border-color .3s",
                    padding: 0,
                  }}
                >
                  <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div style={{ padding: "40px 32px", display: "flex", flexDirection: "column", gap: 18 }}>
            <p style={{ fontSize: ".62rem", letterSpacing: "3px", textTransform: "uppercase", color: t.accent }}>✦ El Yapımı</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.65rem", fontWeight: 400, lineHeight: 1.3, color: t.text }}>
              {product?.name}
            </h2>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", color: t.accent, fontWeight: 500 }}>
              ₺{product?.price.toLocaleString("tr-TR")}
            </div>
            <p style={{ color: t.muted, fontSize: ".9rem", lineHeight: 1.8 }}>{product?.desc}</p>

            <div>
              <p style={{ fontSize: ".65rem", letterSpacing: "2px", textTransform: "uppercase", color: t.muted, marginBottom: 12 }}>Beden Seçin</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {SIZES.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    style={{
                      width: 44,
                      height: 44,
                      border: `1px solid ${selectedSize === s ? t.accent : t.border}`,
                      background: selectedSize === s ? t.accent : "transparent",
                      color: selectedSize === s ? "#0A0A0A" : t.text,
                      fontSize: ".78rem",
                      fontWeight: selectedSize === s ? 600 : 400,
                      transition: "all .25s",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <button
                onClick={() => {
                  if (product) {
                    onAddCart(product, selectedSize);
                    showToast(`${product.name} sepete eklendi`);
                    handleClose();
                  }
                }}
                style={{
                  flex: 1,
                  padding: "15px 20px",
                  background: t.accent,
                  color: "#0A0A0A",
                  fontSize: ".74rem",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  transition: "all .3s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = t.accent2;
                  e.currentTarget.style.boxShadow = `0 0 30px ${t.goldGlow}`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = t.accent;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Sepete Ekle
              </button>
              <button
                onClick={() => {
                  if (product) {
                    onWish(product);
                    showToast(wished ? "Favorilerden çıkarıldı" : "Favorilere eklendi");
                  }
                }}
                style={{
                  width: 50,
                  height: 50,
                  border: `1px solid ${wished ? t.accent : t.border}`,
                  background: wished ? t.accent : "transparent",
                  color: wished ? "#0A0A0A" : t.text,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all .3s",
                  flexShrink: 0,
                }}
              >
                <HeartIcon filled={wished} />
              </button>
            </div>

            <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: 18 }}>
              {["El yapımı üretim", "Premium kumaşlar", "Ücretsiz kargo (₺2.000+)"].map(m => (
                <div key={m} style={{ fontSize: ".78rem", color: t.muted, marginBottom: 6 }}>
                  ✦ {m}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
