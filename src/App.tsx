import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProductCatalog } from './components/ProductCatalog';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ProductCategory } from './data/products';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectForQuote = (productName: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productName) ? prev : [...prev, productName]
    );
    scrollToSection('inquiry');
  };

  const handleToggleProduct = (productName: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productName)
        ? prev.filter((item) => item !== productName)
        : [...prev, productName]
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F9FA] text-[#0D2B3B]">
      <Header onRequestQuote={() => scrollToSection('inquiry')} />

      <main>
        <Hero
          onExploreProducts={() => scrollToSection('products')}
          onGetQuote={() => scrollToSection('inquiry')}
        />
        <WhyChooseUs />
        <ProductCatalog
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          selectedProductNames={selectedProducts}
          onSelectForQuote={handleSelectForQuote}
        />
        <InquirySection
          selectedProducts={selectedProducts}
          onToggleProduct={handleToggleProduct}
          onClearSelectedProducts={() => setSelectedProducts([])}
        />
      </main>

      <Footer onSelectCategory={setActiveCategory} />
      <WhatsAppFloat />
    </div>
  );
}
