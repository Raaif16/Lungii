import { motion } from 'framer-motion';

export function LoadingSpinner() {
  return (
    <motion.div
      className="relative w-6 h-6"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    >
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="2"
          className="text-gold opacity-30"
        />
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="15 85"
          className="text-gold"
        />
      </svg>
    </motion.div>
  );
}
