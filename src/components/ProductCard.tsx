import { useState } from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { ModalDialog } from './ModalDialog';
import { LUNGI_SVGS } from '../data/lungiImages';

interface ProductCardProps {
  product: Product;
  animate?: any;
  initial?: any;
  transition?: any;
}

// Get lungi SVG for product
const getLungiImage = (productName: string): string => {
  return LUNGI_SVGS[productName] || LUNGI_SVGS['Heritage Indigo'];
};

// Color mapping for accent
const PRODUCT_COLORS: Record<string, string> = {
  'Heritage Indigo': '#1a3a52',
  'Celebration Red': '#8B2635',
  'Serenity Mint': '#98B4A6',
  'Golden Warmth': '#D4A574',
  'Deep Shoreline': '#2E5266',
  'Verdant Forest': '#4A6741',
};

export default function ProductCard({
  product,
  animate,
  initial,
  transition,
}: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const lungiImage = getLungiImage(product.name);
  const accentColor = PRODUCT_COLORS[product.name] || '#1a3a52';

  return (
    <>
      <motion.div
        initial={initial}
        animate={animate}
        transition={transition}
        className="bg-white border border-indigo/10 overflow-hidden cursor-pointer group will-change-transform"
        whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(26, 58, 82, 0.12)' }}
        onClick={() => setIsModalOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsModalOpen(true);
          }
        }}
        aria-label={`View details for ${product.name}`}
      >
        {/* Product lungi image */}
        <motion.div
          className="relative overflow-hidden aspect-[4/5] will-change-transform bg-gray-50"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={lungiImage}
            alt={product.name}
            className="w-full h-full object-cover"
            width="400"
            height="500"
            loading="lazy"
          />
          
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-indigo/0 group-hover:bg-indigo/10 transition-colors duration-300" />
          
          {/* Color indicator */}
          <div className="absolute top-4 right-4">
            <div 
              className="w-6 h-6 rounded-full border-2 border-white shadow-md"
              style={{ backgroundColor: accentColor }}
            />
          </div>
        </motion.div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-display text-lg font-bold text-indigo mb-1">
            {product.name}
          </h3>
          <p className="font-body text-sm text-text-black line-clamp-2 leading-relaxed">
            {product.description}
          </p>
          
          <div className="mt-3 pt-3 border-t border-indigo/10 flex items-center justify-between">
            <span className="text-xs text-text-muted">
              Click for details
            </span>
            <span className="text-indigo text-sm">→</span>
          </div>
        </div>
      </motion.div>

      {/* Product Details Modal */}
      <ModalDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={product.name}
      >
        <div className="space-y-5">
          {/* Large lungi image in modal */}
          <div className="relative overflow-hidden">
            <img
              src={lungiImage}
              alt={product.name}
              className="w-full h-auto"
              width="400"
              height="500"
            />
          </div>
          
          <div className="space-y-4">
            <p className="text-text-black leading-relaxed">{product.description}</p>
            
            <div className="flex items-center gap-3 pt-4 border-t border-indigo/10">
              <span className="text-sm text-text-muted">Color:</span>
              <div 
                className="w-6 h-6 rounded border border-gray-200"
                style={{ backgroundColor: accentColor }}
              />
              <span className="text-sm font-medium">{product.name.split(' ')[1]}</span>
            </div>
            
            <button
              className="w-full py-3 bg-indigo text-white font-semibold hover:bg-indigo-light transition"
              onClick={() => {
                setIsModalOpen(false);
                document.getElementById('email-form-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Join Waitlist →
            </button>
          </div>
        </div>
      </ModalDialog>
    </>
  );
}
