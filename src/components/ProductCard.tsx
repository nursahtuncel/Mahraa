import React, { useState } from 'react';
import { Product } from '../types';
import { DARK, LIGHT } from '../data/themes';
import { HeartIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  dark: boolean;
  onOpen: (product: Product) => void;
  onWish: (product: Product) => void;
  wished: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  dark,
  onOpen,
  onWish,
  wished,
}) => {
  const t = dark ? DARK : LIGHT;
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: t.surface,
        border: `1px solid ${hovered ? t.accent : t.border}`,
        cursor: "pointer",
        position: "relative",
        flexShrink: 0,
        width: "clamp(240px, 28vw, 320px)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,.35),0 0 40px ${t.goldGlow}`
          : "0 2px 12px rgba(0,0,0,.12)",
        transition: "transform .4s cubic-bezier(.4,0,.2,1),box-shadow .4s,border-color .4s",
      }}
    >
      {product.badge && (
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            zIndex: 2,
            background: t.accent,
            color: "#0A0A0A",
            fontSize: ".6rem",
            letterSpacing: "2px",
            textTransform: "uppercase",
            padding: "5px 12px",
            fontWeight: 600,
          }}
        >
          {product.badge}
        </div>
      )}

      {/* Wishlist */}
      <button
        onClick={e => {
          e.stopPropagation();
          onWish(product);
        }}
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          zIndex: 2,
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: wished ? t.accent : "rgba(10,10,10,.55)",
          color: wished ? "#0A0A0A" : "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backdropFilter: "blur(8px)",
          transition: "all .3s",
          border: `1px solid ${wished ? t.accent : "rgba(255,255,255,.2)"}`,
          opacity: hovered || wished ? 1 : 0,
        }}
      >
        <HeartIcon filled={wished} />
      </button>

      {/* Image */}
      <div
        style={{ aspectRatio: "3/4", overflow: "hidden", background: t.surface2, position: "relative" }}
        onClick={() => onOpen(product)}
      >
        {!imgLoaded && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div
              style={{
                width: 32,
                height: 32,
                border: `2px solid ${t.border}`,
                borderTopColor: t.accent,
                borderRadius: "50%",
                animation: "spinnerRing 1s linear infinite",
              }}
            />
          </div>
        )}
        <img
          src={product.images[0]}
          alt={product.name}
          onLoad={() => setImgLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.07)" : "scale(1)",
            transition: "transform .7s cubic-bezier(.4,0,.2,1)",
            opacity: imgLoaded ? 1 : 0,
          }}
        />
        {/* Quick view overlay */}
        {hovered && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "rgba(10,10,10,.82)",
              backdropFilter: "blur(12px)",
              padding: "14px",
              textAlign: "center",
              fontSize: ".7rem",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: t.accent,
            }}
          >
            Detayları Gör →
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "18px 18px 22px" }} onClick={() => onOpen(product)}>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: "1.05rem",
            fontWeight: 400,
            letterSpacing: 0.5,
            lineHeight: 1.3,
            marginBottom: 8,
            color: t.text,
          }}
        >
          {product.name}
        </h3>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: t.accent, fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", fontWeight: 500 }}>
            ₺{product.price.toLocaleString("tr-TR")}
          </span>
          <span style={{ fontSize: ".62rem", letterSpacing: "2px", textTransform: "uppercase", color: t.muted }}>
            El Yapımı
          </span>
        </div>
      </div>
    </div>
  );
};
