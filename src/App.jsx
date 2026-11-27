import React, { useMemo, useState } from 'react';
import productsData from './data/products.json';
import galleryData from './data/gallery.json';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RecentWorksSection } from './components/RecentWorksSection';
import { CatalogSection } from './components/CatalogSection';
import { CustomOrderSection } from './components/CustomOrderSection';
import { GallerySection } from './components/GallerySection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QrModal } from './components/QrModal';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [qrOpen, setQrOpen] = useState(false);

  const recentWorks = useMemo(
    () => productsData.filter((item) => item.recent),
    []
  );

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#3B2B2D]">
      <Navbar onOpenQr={() => setQrOpen(true)} />

      <main>
        <Hero />
        <RecentWorksSection
          works={recentWorks}
          onSelectProduct={setSelectedProduct}
        />
        <CatalogSection
          products={productsData}
          onSelectProduct={setSelectedProduct}
        />
        <CustomOrderSection />
        <GallerySection items={galleryData} />
        <AboutSection />
      </main>

      <Footer onOpenQr={() => setQrOpen(true)} />
      <FloatingWhatsApp />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <QrModal isOpen={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}
