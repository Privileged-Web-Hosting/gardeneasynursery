import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import SuppliesAndHeritage from './components/SuppliesAndHeritage';
import ContactSection from './components/ContactSection';
import OrderBagDrawer from './components/OrderBagDrawer';
import Footer from './components/Footer';

export default function App() {
  const [bagItems, setBagItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleAddToBag = (product) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, nextQty) => {
    setBagItems((prev) =>
      nextQty <= 0
        ? prev.filter((item) => item.id !== id)
        : prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item))
    );
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <Header bagCount={totalBagCount} onOpenBag={() => setDrawerOpen(true)} />
      <main>
        <Hero />
        <CatalogSection bagItems={bagItems} onAddToBag={handleAddToBag} />
        <SuppliesAndHeritage />
        <ContactSection />
      </main>
      <Footer />
      <OrderBagDrawer
        isOpen={drawerOpen}
        items={bagItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => setBagItems([])}
      />
    </>
  );
}
