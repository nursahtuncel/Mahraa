import { useState, useEffect } from "react";
import { Product, CartItem } from "./types";
import { GlobalStyle } from "./components/GlobalStyle";
import { SplashScreen } from "./components/SplashScreen";
import { Header } from "./components/Header";
import { MobileMenu } from "./components/MobileMenu";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Shop } from "./components/Shop";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ProductModal } from "./components/ProductModal";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { SearchOverlay } from "./components/SearchOverlay";
import { WaFloat } from "./components/WaFloat";
import { BackToTop } from "./components/BackToTop";
import { Toast } from "./components/Toast";
import { useToast } from "./hooks/useToast";

export default function App() {
  const [dark, setDark] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("mahraa_cart") || "[]");
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("mahraa_wish") || "[]");
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [toast, showToast] = useToast();

  useEffect(() => {
    localStorage.setItem("mahraa_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("mahraa_wish", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id && i.size === size);
      if (existing) {
        return prev.map(i =>
          i.id === product.id && i.size === size ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
  };

  const removeFromCart = (id: number, size: string) => {
    setCart(prev => prev.filter(i => !(i.id === id && i.size === size)));
  };

  const toggleWish = (product: Product) => {
    setWishlist(prev =>
      prev.some(i => i.id === product.id)
        ? prev.filter(i => i.id !== product.id)
        : [...prev, product]
    );
  };

  const openModal = (product: Product) => {
    setCartOpen(false);
    setWishOpen(false);
    setModalProduct(product);
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      <GlobalStyle dark={dark} />
      <SplashScreen />
      <Header
        dark={dark}
        setDark={setDark}
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
        wishCount={wishlist.length}
        onCart={() => setCartOpen(true)}
        onWish={() => setWishOpen(true)}
        onSearch={() => setSearchOpen(true)}
        onMenu={() => setMenuOpen(true)}
      />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} dark={dark} />
      <main>
        <Hero />
        <Marquee dark={dark} />
        <Shop
          dark={dark}
          onOpen={openModal}
          wishlist={wishlist}
          onWish={p => {
            toggleWish(p);
            showToast(wishlist.some(i => i.id === p.id) ? "Favorilerden çıkarıldı" : "Favorilere eklendi");
          }}
        />
        <About dark={dark} />
        <Contact dark={dark} />
      </main>
      <Footer dark={dark} />

      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        dark={dark}
        onAddCart={addToCart}
        onWish={toggleWish}
        wished={modalProduct ? wishlist.some(i => i.id === modalProduct.id) : false}
        showToast={showToast}
      />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onRemove={removeFromCart} dark={dark} />
      <WishlistDrawer
        open={wishOpen}
        onClose={() => setWishOpen(false)}
        wishlist={wishlist}
        onRemove={id => setWishlist(prev => prev.filter(i => i.id !== id))}
        onOpen={openModal}
        dark={dark}
      />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onOpen={openModal} dark={dark} />

      <WaFloat />
      <BackToTop dark={dark} />
      <Toast msg={toast} dark={dark} />
    </div>
  );
}
