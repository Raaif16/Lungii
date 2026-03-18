import { motion } from 'framer-motion';

export default function WhatIsLungi() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-12 will-change-transform"
    >
      <div className="space-y-4">
        <h2 className="text-5xl md:text-6xl font-display text-indigo font-bold leading-tight">
          What is a
          <span className="block text-gold">Lungi?</span>
        </h2>
        <p className="text-xl text-text-black leading-relaxed max-w-2xl">
          A lungi is a traditional wraparound skirt worn across South Asia—particularly India, Bangladesh, and Sri Lanka. 
          It's woven from lightweight cotton or silk, designed for hot climates, and represents centuries of heritage.
        </p>
      </div>

      {/* Illustrated breakdown instead of fake photo */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {[
          {
            icon: '🧵',
            title: 'The Fabric',
            desc: 'Lightweight cotton or silk, breathable for tropical climates',
            color: '#1a3a52'
          },
          {
            icon: '🎭',
            title: 'The Culture',
            desc: 'Worn in temples, at home, during celebrations—part of identity',
            color: '#8B2635'
          },
          {
            icon: '👐',
            title: 'The Simplicity',
            desc: 'No buttons, no zippers—just wrap, tie, and go',
            color: '#4A6741'
          }
        ].map((item, index) => (
          <motion.div
            key={item.title}
            className="bg-white border border-indigo/10 p-8 relative overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
          >
            {/* Color accent bar */}
            <div 
              className="absolute top-0 left-0 w-full h-1"
              style={{ backgroundColor: item.color }}
            />
            
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-2xl font-display text-indigo font-semibold mb-3">
              {item.title}
            </h3>
            <p className="text-text-black leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* How to wear - visual diagram */}
      <div className="bg-indigo text-cream p-8 md:p-12 mt-12 relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-8">
            How to Wear
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', text: 'Wrap around your waist' },
              { step: '2', text: 'Tie at the back or side' },
              { step: '3', text: 'Adjust for comfort' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="flex items-start gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center text-xl font-bold text-gold shrink-0">
                  {item.step}
                </div>
                <p className="text-lg leading-relaxed pt-2">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Decorative pattern */}
        <div 
          className="absolute top-0 right-0 w-64 h-64 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 20px,
              currentColor 20px,
              currentColor 40px
            )`
          }}
        />
      </div>

      {/* Cultural significance quote */}
      <motion.div 
        className="mt-12 pt-12 border-t-2 border-gold/30"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <blockquote className="text-2xl md:text-3xl font-display text-indigo font-light italic text-center max-w-3xl mx-auto">
          "The lungi isn't just clothing—it's a cultural identity. It represents connection to heritage while offering comfort that modern fashion often overlooks."
        </blockquote>
        
        <div className="text-center mt-6 text-text-muted">
          — Traditional Wisdom
        </div>
      </motion.div>
    </motion.div>
  );
}
