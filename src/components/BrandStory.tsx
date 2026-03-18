import { motion } from 'framer-motion';

export default function BrandStory() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-8 max-w-3xl will-change-transform"
    >
      <h2 className="text-4xl md:text-5xl font-display text-indigo font-light leading-tight">
        Why Lungis Matter Now
      </h2>

      <p className="text-lg text-text-black leading-relaxed">
        Fashion forgot about comfort. The industry obsesses over trends while ignoring what actually feels good. 
        We're here to change that. Lungis are the antidote to fast fashion—timeless, durable, and unapologetically comfortable.
      </p>

      <p className="text-lg text-text-black leading-relaxed">
        We believe heritage-inspired doesn't mean old-fashioned. It means honoring tradition while making it cool for today. 
        A lungi isn't a costume—it's a statement that comfort and culture can be fashionable, cheeky, and irreverent all at once.
      </p>

      <div className="pt-8 border-t border-indigo border-opacity-20">
        <p className="italic text-text-muted">
          "Comfort woven into tradition. Heritage refined for today."
        </p>
      </div>
    </motion.div>
  );
}
