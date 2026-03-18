import { motion } from 'framer-motion';

export function ChatBubble() {
  const handleClick = () => {
    window.location.href = 'mailto:hello@lungi.com?subject=Question%20about%20Lungis';
  };

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 w-14 h-14 rounded-full bg-indigo text-white shadow-lg flex items-center justify-center will-change-transform"
      aria-label="Chat with us"
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: 1,
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{ willChange: 'transform' }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      <span className="sr-only">Chat with us</span>
    </motion.button>
  );
}
