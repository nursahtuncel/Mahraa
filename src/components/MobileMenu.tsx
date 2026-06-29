import React from 'react';
import { DARK, LIGHT } from '../data/themes';
import { WP_LINK } from '../data/products';
import { WaIcon, IgIcon, TkIcon } from './Icons';
import { SocialLink } from './SocialLink';
import { scrollTo } from '../utils/scroll';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  dark: boolean;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ open, onClose, dark }) => {
  const t = dark ? DARK : LIGHT;
  const links = [
    ["Ana Sayfa", "hero"],
    ["Mağaza", "shop"],
    ["Hakkımızda", "about"],
    ["İletişim", "contact"],
  ];
  return (
    <div style={{ position:"fixed", top:0, left:0, width:"100%", height:"100%", background: dark ? "#0A0A0A" : t.bg, zIndex:2000, transform: open ? "translateX(0)" : "translateX(-100%)", transition:"transform .45s cubic-bezier(.4,0,.2,1)", overflowY:"auto", padding:24 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:40 }}>
        <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.4rem", letterSpacing:8, color:t.accent }}>MAHRAA</span>
        <button onClick={onClose} style={{ fontSize:"1.5rem", color:t.text }}>✕</button>
      </div>
      <nav>
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`}
            onClick={(e) => { e.preventDefault(); onClose(); setTimeout(() => scrollTo(id), 350); }}
            style={{ display:"block", padding:"16px 0", fontSize:"1rem", letterSpacing:"1.5px", textTransform:"uppercase", borderBottom:`1px solid ${t.border}`, color:t.text }}>
            {label}
          </a>
        ))}
      </nav>
      <div style={{ marginTop:48, display:"flex", gap:16 }}>
        <SocialLink href={WP_LINK} label="WhatsApp" dark={dark}><WaIcon /></SocialLink>
        <SocialLink href="https://instagram.com/mahraa" label="Instagram" dark={dark}><IgIcon /></SocialLink>
        <SocialLink href="https://tiktok.com/@mahraa" label="TikTok" dark={dark}><TkIcon /></SocialLink>
      </div>
    </div>
  );
};
