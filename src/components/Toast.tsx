import React from 'react';
import { DARK, LIGHT } from '../data/themes';

interface ToastProps {
  msg: string | null;
  dark: boolean;
}

export const Toast: React.FC<ToastProps> = ({ msg, dark }) => {
  const t = dark ? DARK : LIGHT;
  if (!msg) return null;
  return (
    <div
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        zIndex: 9000,
        background: dark ? t.surface : "#2A2420",
        border: `1px solid ${t.accent}`,
        color: dark ? t.text : "#E8DFD2",
        padding: "13px 22px",
        fontSize: ".8rem",
        letterSpacing: "1px",
        boxShadow: "0 8px 40px rgba(0,0,0,.4)",
        animation: "toastIn .35s both",
      }}
    >
      {msg}
    </div>
  );
};
