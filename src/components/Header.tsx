import React, { useState, useEffect } from 'react';
import { DARK, LIGHT } from '../data/themes';
import { scrollTo } from '../utils/scroll';
import { SearchIcon, HeartIcon, CartIcon } from './Icons';

interface HeaderProps {
  dark: boolean;
  setDark: React.Dispatch<React.SetStateAction<boolean>>;
  cartCount: number;
  wishCount: number;
  onCart: () => void;
  onWish: () => void;
  onSearch: () => void;
  onMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  dark,
  setDark,
  cartCount,
  wishCount,
  onCart,
  onWish,
  onSearch,
  onMenu,
}) => {
  const t = dark ? DARK : LIGHT;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const IconBtn: React.FC<{
    onClick: () => void;
    label: string;
    badge?: number;
    children: React.ReactNode;
  }> = ({ onClick, label, badge, children }) => (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 42,
        height: 42,
        position: "relative",
        borderRadius: "50%",
        color: t.text,
        transition: "background .3s",
        flexShrink: 0,
      }}
      onMouseEnter={e => { e.currentTarget.style.background = t.surface; }}
      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
    >
      {children}
      {badge !== undefined && badge > 0 && (
        <span
          style={{
            position: "absolute",
            top: 2,
            right: 0,
            background: t.accent,
            color: "#fff",
            fontSize: ".55rem",
            width: 17,
            height: 17,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );

  const NavLink: React.FC<{
    href: string;
    label: string;
    sectionId?: string;
  }> = ({ href, label, sectionId }) => (
    <a
      href={href}
      onClick={
        sectionId
          ? e => {
              e.preventDefault();
              scrollTo(sectionId);
            }
          : undefined
      }
      style={{
        fontSize: ".75rem",
        letterSpacing: "1.8px",
        textTransform: "uppercase",
        fontWeight: 400,
        position: "relative",
        padding: "4px 0",
        color: t.text,
        transition: "color .3s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.color = t.accent;
        const line = e.currentTarget.querySelector("span");
        if (line) line.style.width = "100%";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.color = t.text;
        const line = e.currentTarget.querySelector("span");
        if (line) line.style.width = "0";
      }}
    >
      {label}
      <span
        style={{
          position: "absolute",
          bottom: -2,
          left: 0,
          width: 0,
          height: 1.5,
          background: t.accent,
          transition: "width .4s cubic-bezier(.4,0,.2,1)",
          display: "block",
        }}
      />
    </a>
  );

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: scrolled ? t.headerScrolled : t.headerBg,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: scrolled ? `1px solid ${t.border}` : "1px solid transparent",
        boxShadow: scrolled ? "0 2px 40px rgba(0,0,0,.1)" : "none",
        transition: "all .4s cubic-bezier(.4,0,.2,1)",
      }}
    >
      <div className="header-container">
        {/* Left */}
        <div style={{ display: "flex", alignItems: "center", gap: 20, flex: 1 }}>
          <button
            className="hamburger-btn"
            onClick={onMenu}
            aria-label="Menü"
            style={{ display: "none", flexDirection: "column", gap: 5, width: 24 }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{ display: "block", height: 1.5, background: t.text, width: "100%", borderRadius: 1 }} />
            ))}
          </button>
          <nav className="desktop-only" style={{ display: "flex", gap: 32 }}>
            <NavLink href="#hero" label="Ana Sayfa" sectionId="hero" />
            <NavLink href="#shop" label="Mağaza" sectionId="shop" />
            <NavLink href="#about" label="Hakkımızda" sectionId="about" />
            <NavLink href="#contact" label="İletişim" sectionId="contact" />
          </nav>
        </div>

        {/* Logo */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {dark && (
            <span className="mahraa-logo-glow">
              MAHRAA
            </span>
          )}
          <button
            className="mahraa-logo-btn"
            onClick={() => scrollTo("hero")}
          >
            <span className={`mahraa-logo-text ${dark ? "" : "light"}`}>
              MAHRAA
            </span>
          </button>
        </div>

        {/* Right */}
        <div className="header-right-actions">
          <IconBtn onClick={onSearch} label="Ara">
            <SearchIcon />
          </IconBtn>
          <IconBtn onClick={onWish} label="Favoriler" badge={wishCount}>
            <HeartIcon />
          </IconBtn>

          {/* Theme Toggle — pill switch */}
          <button
            className="theme-toggle-pill"
            onClick={() => setDark(d => !d)}
            title="Tema Değiştir"
            aria-label="Tema Değiştir"
          >
            <span className="toggle-icon toggle-moon">🌙</span>
            <span className="toggle-icon toggle-sun">☀️</span>
          </button>

          <IconBtn onClick={onCart} label="Sepet" badge={cartCount}>
            <CartIcon />
          </IconBtn>
        </div>
      </div>
      {/* Gold underline */}
      <div
        style={{
          position: "absolute",
          bottom: -2,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg,transparent,#C9A96E,transparent)",
          boxShadow: "0 2px 25px rgba(201,169,110,.7),0 4px 60px rgba(201,169,110,.3)",
        }}
      />
    </header>
  );
};
