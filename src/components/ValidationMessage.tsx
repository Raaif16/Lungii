import { motion } from 'framer-motion';

interface ValidationMessageProps {
  type: 'success' | 'error' | 'none';
  message?: string;
}

export function ValidationMessage({ type, message }: ValidationMessageProps) {
  if (type === 'none') return null;

  return (
    <motion.div
      className={`flex items-center gap-2 text-sm font-medium ${
        type === 'success' ? 'text-green-600' : 'text-red-600'
      }`}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2 }}
    >
      {type === 'success' ? (
        <span className="text-lg">✓</span>
      ) : (
        <span className="text-lg">⚠</span>
      )}
      {message}
    </motion.div>
  );
}
