import React from 'react';
import { DARK, LIGHT } from '../data/themes';

interface SocialLinkProps {
  href: string;
  label: string;
  dark: boolean;
  children: React.ReactNode;
}

export const SocialLink: React.FC<SocialLinkProps> = ({ href, label, dark, children }) => {
  const t = dark ? DARK : LIGHT;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      style={{ width:40, height:40, borderRadius:"50%", border:`1px solid ${t.border}`, display:"flex", alignItems:"center", justifyContent:"center", color:t.muted, transition:"all .3s" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor=t.accent; e.currentTarget.style.color=t.accent; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor=t.border; e.currentTarget.style.color=t.muted; }}>
      {children}
    </a>
  );
};
