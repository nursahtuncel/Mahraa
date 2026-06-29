export interface Product {
  id: number;
  name: string;
  price: number;
  desc: string;
  badge: string | null;
  images: string[];
}

export interface CartItem extends Product {
  size: string;
  qty: number;
}

export interface ThemeTokens {
  bg: string;
  text: string;
  accent: string;
  accent2: string;
  goldGlow: string;
  muted: string;
  surface: string;
  surface2: string;
  border: string;
  headerBg: string;
  headerScrolled: string;
}
