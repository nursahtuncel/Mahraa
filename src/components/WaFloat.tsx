import React from 'react';
import { WP_LINK } from '../data/products';
import { WaIcon } from './Icons';

export const WaFloat: React.FC = () => {
  return (
    <a
      href={WP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      style={{
        position: "fixed",
        bottom: 28,
        left: 28,
        zIndex: 500,
        width: 54,
        height: 54,
        borderRadius: "50%",
        background: "#25D366",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 24px rgba(37,211,102,.4)",
        transition: "transform .3s",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
    >
      <WaIcon size={26} color="#fff" />
    </a>
  );
};
