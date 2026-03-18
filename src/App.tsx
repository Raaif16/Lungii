import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatIsLungi from './components/WhatIsLungi';
import BrandStory from './components/BrandStory';
import EmailForm from './components/EmailForm';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { ChatBubble } from './components/ChatBubble';
import { Helmet } from 'react-helmet-async';
import { ORGANIZATION_SCHEMA } from './data/seo';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Discover Lungis — Comfort Woven Into Tradition | Lungi</title>
        <meta name="description" content="Heritage-inspired traditional Indian lungis reimagined for modern wear. Learn cultural significance and explore our collections." />
        <meta property="og:title" content="Discover Lungis — Comfort Woven Into Tradition" />
        <meta property="og:description" content="Heritage-inspired traditional Indian lungis reimagined for modern wear. Learn cultural significance and explore our collections." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lungi.com" />
        <meta property="og:image" content="https://lungi.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Traditional lungi displayed with cultural context" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Discover Lungis — Comfort Woven Into Tradition" />
        <meta name="twitter:description" content="Heritage-inspired traditional Indian lungis reimagined for modern wear. Learn cultural significance and explore our collections." />
        <meta name="twitter:image" content="https://lungi.com/og-image.jpg" />
        <link rel="canonical" href="https://lungi.com" />
        <script type="application/ld+json">
          {JSON.stringify(ORGANIZATION_SCHEMA)}
        </script>
      </Helmet>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-gold focus:text-indigo focus:font-semibold focus:rounded"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="min-h-screen pt-20">
        <section id="hero-section">
          <Hero />
        </section>

        <section id="what-is-lungi-section" className="py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <WhatIsLungi />
          </div>
        </section>

        <section id="brand-story-section" className="py-20 md:py-24 bg-cream">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <BrandStory />
          </div>
        </section>

        <section id="email-form-section" className="py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <EmailForm />
          </div>
        </section>

        <section id="products-section" className="py-20 md:py-24 bg-cream">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <ProductGrid />
          </div>
        </section>
      </main>
      <Footer />
      <ChatBubble />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
    </Routes>
  );
}
