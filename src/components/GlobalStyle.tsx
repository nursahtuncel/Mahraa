import React from 'react';
import { DARK, LIGHT } from '../data/themes';

interface GlobalStyleProps {
  dark: boolean;
}

export const GlobalStyle: React.FC<GlobalStyleProps> = ({ dark }) => {
  const t = dark ? DARK : LIGHT;
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; font-size: 16px; -webkit-font-smoothing: antialiased; }
      body { font-family: 'Jost', sans-serif; background: ${t.bg}; color: ${t.text}; overflow-x: hidden; transition: background .4s, color .4s; line-height: 1.6; }
      ::selection { background: ${t.accent}; color: #0A0A0A; }
      a { color: inherit; text-decoration: none; }
      button { cursor: pointer; border: none; background: none; font-family: inherit; color: inherit; }
      img { max-width: 100%; height: auto; display: block; }

      @keyframes logoShimmer { 0% { background-position: 0 0; } 50% { background-position: 100% 0; } 100% { background-position: 0 0; } }
      @keyframes glowPulse { 0%,100% { filter: blur(16px); opacity: .6; } 50% { filter: blur(30px); opacity: 1; } }
      @keyframes marqueeScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes heroZoom { 0% { transform: scale(1.05); } 100% { transform: scale(1.12); } }
      @keyframes splashFade { 0% { opacity: 1; } 80% { opacity: 1; } 100% { opacity: 0; } }
      @keyframes spinnerRing { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      @keyframes toastIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
      @keyframes shimmerBg { 0%,100% { background-position: 0 0; } 50% { background-position: 100% 0; } }

      .reveal-elem { opacity: 0; transform: translateY(40px); transition: opacity .8s cubic-bezier(.4,0,.2,1), transform .8s cubic-bezier(.4,0,.2,1); }
      .reveal-elem.visible { opacity: 1; transform: translateY(0); }

      .cart-drawer-inner { transform: translateX(100%); transition: transform .4s cubic-bezier(.4,0,.2,1); }
      .cart-drawer-inner.open { transform: translateX(0); }
      .wish-drawer-inner { transform: translateX(100%); transition: transform .4s cubic-bezier(.4,0,.2,1); }
      .wish-drawer-inner.open { transform: translateX(0); }

      .product-modal-overlay-bg { opacity: 0; transition: opacity .3s; }
      .product-modal-overlay-bg.open { opacity: 1; }
      .product-modal-box { opacity: 0; transform: scale(.96) translateY(24px); transition: opacity .35s, transform .35s cubic-bezier(.4,0,.2,1); }
      .product-modal-box.open { opacity: 1; transform: scale(1) translateY(0); }

      .search-overlay-bg { opacity: 0; pointer-events: none; transition: opacity .3s; }
      .search-overlay-bg.open { opacity: 1; pointer-events: auto; }

      /* ── RESPONSIVE HEADER & LOGO ── */
      .header-container {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 72px;
        padding: 0 16px;
        max-width: 1400px;
        margin: 0 auto;
      }
      @media (min-width: 768px) {
        .header-container {
          padding: 0 40px;
        }
      }

      .header-right-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 1;
        justify-content: flex-end;
      }
      @media (min-width: 768px) {
        .header-right-actions {
          gap: 12px;
        }
      }

      .mahraa-logo-btn {
        font-family: 'Cormorant Garamond', serif;
        font-size: 1.25rem;
        font-weight: 300;
        letter-spacing: 5px;
        text-transform: uppercase;
        position: relative;
        z-index: 2;
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      @media (min-width: 768px) {
        .mahraa-logo-btn {
          font-size: 1.9rem;
          letter-spacing: 12px;
        }
      }

      .mahraa-logo-text {
        background: linear-gradient(90deg,#B8935A,#C9A96E,#F5E6B8,#FFFAE0,#F5E6B8,#C9A96E,#B8935A);
        background-size: 300% 100%;
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: logoShimmer 3s ease-in-out infinite;
        display: inline-block;
      }
      .mahraa-logo-text.light {
        background: linear-gradient(90deg,#7A6238,#96783C,#B8935A,#96783C,#7A6238);
        background-size: 300% 100%;
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: logoShimmer 3s ease-in-out infinite;
      }

      .mahraa-logo-glow {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-family: 'Cormorant Garamond', serif;
        font-size: 1.25rem;
        font-weight: 300;
        letter-spacing: 5px;
        text-transform: uppercase;
        color: #D4AA60;
        white-space: nowrap;
        filter: blur(15px);
        animation: glowPulse 3s ease-in-out infinite;
        pointer-events: none;
        opacity: 0.6;
      }
      @media (min-width: 768px) {
        .mahraa-logo-glow {
          font-size: 1.9rem;
          letter-spacing: 12px;
          filter: blur(20px);
        }
      }

      /* ── THEME TOGGLE (pill switch — original style) ── */
      .theme-toggle-pill {
        position: relative; width: 48px; height: 26px;
        background: ${t.surface2}; border-radius: 13px; cursor: pointer;
        border: 1px solid ${t.border}; transition: background .35s, border-color .35s;
        display: flex; align-items: center; flex-shrink: 0;
      }
      .theme-toggle-pill::before {
        content: ''; position: absolute;
        left: ${dark ? "3px" : "25px"};
        width: 20px; height: 20px; border-radius: 50%;
        background: ${t.accent}; transition: left .35s cubic-bezier(.4,0,.2,1), background .35s;
      }
      .toggle-icon { position: absolute; font-size: .7rem; top: 50%; transform: translateY(-50%); line-height: 1; transition: opacity .3s; }
      .toggle-moon { left: 6px; opacity: ${dark ? "1" : ".4"}; }
      .toggle-sun  { right: 5px; opacity: ${dark ? ".4" : "1"}; }

      ::-webkit-scrollbar { width: 4px; height: 4px; }
      ::-webkit-scrollbar-track { background: ${t.bg}; }
      ::-webkit-scrollbar-thumb { background: ${t.accent}; border-radius: 2px; }

      @media (max-width: 768px) {
        .desktop-only { display: none !important; }
        .hamburger-btn { display: flex !important; }
      }
      @media (min-width: 769px) {
        .mobile-only { display: none !important; }
        .hamburger-btn { display: none !important; }
      }

      /* Modal gallery mobile */
      @media (max-width: 640px) {
        .modal-grid { grid-template-columns: 1fr !important; }
        .about-grid { grid-template-columns: 1fr !important; }
        .contact-grid { grid-template-columns: 1fr !important; }
        .footer-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>
  );
};
