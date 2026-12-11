import { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { StoryModal } from './components/StoryModal';
import { LightboxModal } from './components/LightboxModal';
import {
  COFFEE_MENU,
  GALLERY_ITEMS,
  type CoffeeProduct,
  type GalleryItem,
} from './data/coffeeData';

const CART_STORAGE_KEY = 'coffee_house_cart_v1';

export default function App() {
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartQuantities));
    } catch {
      // Ignore storage quota issues
    }
  }, [cartQuantities]);

  const cartItems: CartItem[] = useMemo(() => {
    return COFFEE_MENU.filter((product) => (cartQuantities[product.id] || 0) > 0).map(
      (product) => ({
        product,
        quantity: cartQuantities[product.id],
      })
    );
  }, [cartQuantities]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product: CoffeeProduct) => {
    setCartQuantities((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartQuantities((prev) => {
      const nextQty = (prev[productId] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCartQuantities((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
  };

  const scrollToMenu = () => {
    const el = document.querySelector('#menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGalleryStep = (direction: -1 | 1) => {
    if (!activeGalleryItem) return;
    const currentIndex = GALLERY_ITEMS.findIndex((g) => g.id === activeGalleryItem.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    setActiveGalleryItem(GALLERY_ITEMS[nextIndex]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F4EE] text-[#1C1410]">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero onExploreMenu={scrollToMenu} onOrderNow={() => setIsCartOpen(true)} />

        <MenuSection
          cartQuantities={cartQuantities}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        <AboutSection onLearnMore={() => setIsStoryOpen(true)} />

        <WhyChooseUs />

        <GallerySection onSelectPhoto={(item) => setActiveGalleryItem(item)} />

        <ReviewsSection />

        <ContactSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onAddToCart={handleAddToCart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <StoryModal
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
        onExploreMenu={scrollToMenu}
      />

      <LightboxModal
        item={activeGalleryItem}
        onClose={() => setActiveGalleryItem(null)}
        onPrev={() => handleGalleryStep(-1)}
        onNext={() => handleGalleryStep(1)}
      />
    </div>
  );
}
