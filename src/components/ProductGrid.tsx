import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { PRODUCTS } from '../data/products';

export default function ProductGrid() {
  const { staggerChild } = useScrollAnimation();

  return (
    <div className="w-full">
      <h2 className="text-4xl font-display text-indigo mb-12">
        Curated Collections
      </h2>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 will-change-transform"
        variants={{
          initial: { opacity: 0 },
          animate: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.2,
            },
          },
        }}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '0px 0px -50px 0px' }}
      >
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            initial={staggerChild.initial}
            animate={staggerChild.whileInView}
            transition={staggerChild.transition}
          />
        ))}
      </motion.div>
    </div>
  );
}
