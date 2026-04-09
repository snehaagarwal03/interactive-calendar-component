import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HeroImage({ monthTheme, activeHoliday }) {
  // Use query as a consistent seed for picsum.photos for reliable loading
  const query = activeHoliday ? activeHoliday.query : monthTheme.query;
  const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(query)}/800/1200`;

  // Framer motion variants for smooth crossfade between images
  const fadeVariants = {
    initial: { opacity: 0, scale: 1.05 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0 }
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-gray-200">
      <AnimatePresence mode="popLayout">
        <motion.div
           key={query} // Trigger re-render/animation on query change
           variants={fadeVariants}
           initial="initial"
           animate="animate"
           exit="exit"
           transition={{ duration: 1.2, ease: "easeInOut" }}
           className="absolute inset-0 bg-cover bg-center"
           style={{ backgroundImage: `url('${imageUrl}')` }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </div>
  );
}
