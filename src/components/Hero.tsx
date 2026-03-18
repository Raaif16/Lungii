import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { LUNGI_SVGS } from '../data/lungiImages';

export interface HeroProps {
  onCtaClick?: () => void;
}

// Color options for the hero lungi
const COLOR_OPTIONS = [
  { name: 'Heritage Indigo', color: '#1a3a52', image: LUNGI_SVGS['Heritage Indigo'] },
  { name: 'Celebration Red', color: '#8B2635', image: LUNGI_SVGS['Celebration Red'] },
  { name: 'Serenity Mint', color: '#98B4A6', image: LUNGI_SVGS['Serenity Mint'] },
  { name: 'Golden Warmth', color: '#D4A574', image: LUNGI_SVGS['Golden Warmth'] },
  { name: 'Deep Shoreline', color: '#2E5266', image: LUNGI_SVGS['Deep Shoreline'] },
  { name: 'Verdant Forest', color: '#4A6741', image: LUNGI_SVGS['Verdant Forest'] },
];

export function Hero({ onCtaClick }: HeroProps) {
  const { enterAnimation } = useScrollAnimation();
  const [selectedColor, setSelectedColor] = useState(0);

  const handleCtaClick = () => {
    const emailSection = document.getElementById('email-form-section');
    if (emailSection) {
      emailSection.scrollIntoView({ behavior: 'smooth' });
    }
    onCtaClick?.();
  };

  return (
    <motion.section
      initial={enterAnimation.initial}
      whileInView={enterAnimation.whileInView}
      transition={enterAnimation.transition}
      viewport={enterAnimation.viewport}
      className="w-full bg-cream py-16 md:py-24 lg:py-32 px-4 will-change-transform"
      role="region"
      aria-labelledby="hero-headline"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            className="order-2 lg:order-1 will-change-transform"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <motion.p
              className="text-gold font-semibold tracking-wider uppercase text-sm mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Coming Soon
            </motion.p>
            
            <motion.h1
              id="hero-headline"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.1] text-indigo"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              The Traditional Lungi,
              <span className="block text-gold mt-1">Reimagined.</span>
            </motion.h1>

            <motion.p 
              className="font-body text-lg md:text-xl text-text-black mb-8 max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Heritage craftsmanship meets modern comfort. We're bringing the timeless lungi to the world—with quality, culture, and style.
            </motion.p>

            <motion.button
              onClick={handleCtaClick}
              className="px-8 py-4 bg-indigo hover:bg-indigo-light text-white font-semibold transition-colors duration-200 outline-offset-2 focus:outline-2 focus:outline-indigo"
              aria-label="Scroll to email signup form"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Early Access
            </motion.button>
          </motion.div>

          {/* Right: Lungi Image */}
          <motion.div
            className="order-1 lg:order-2 will-change-transform"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              {/* Main lungi image */}
              <div className="relative overflow-hidden shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedColor}
                    src={COLOR_OPTIONS[selectedColor].image}
                    alt={`${COLOR_OPTIONS[selectedColor].name} lungi`}
                    className="w-full h-auto"
                    width="400"
                    height="500"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>
              </div>
              
              {/* Color selector */}
              <div className="mt-6">
                <motion.div
                  className="flex justify-center gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  {COLOR_OPTIONS.map((option, i) => (
                    <button
                      key={option.color}
                      onClick={() => setSelectedColor(i)}
                      className={`w-10 h-10 rounded-full border-2 shadow-lg transition-all duration-200 ${
                        selectedColor === i
                          ? 'border-gold scale-110 ring-2 ring-gold ring-offset-2'
                          : 'border-white hover:scale-105'
                      }`}
                      style={{
                        backgroundColor: option.color,
                      }}
                      aria-label={`Select ${option.name}`}
                    />
                  ))}
                </motion.div>

                {/* Selected color name */}
                <motion.p
                  className="mt-4 text-center font-display text-lg text-indigo font-semibold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={selectedColor}
                >
                  {COLOR_OPTIONS[selectedColor].name}
                </motion.p>
              </div>
            </div>          
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default Hero;
