import React, { useState, useEffect } from 'react';
import { DARK, LIGHT } from '../data/themes';

interface BackToTopProps {
  dark: boolean;
}

export const BackToTop: React.FC<BackToTopProps> = ({ dark }) => {
  const t = dark ? DARK : LIGHT;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 500,
        width: 44,
        height: 44,
        border: `1px solid ${t.border}`,
        borderRadius: "50%",
        background: t.surface,
        color: t.text,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 16px rgba(0,0,0,.25)",
        transition: "all .3s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = t.accent;
        e.currentTarget.style.color = t.accent;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = t.border;
        e.currentTarget.style.color = t.text;
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
      </svg>
    </button>
  );
};
