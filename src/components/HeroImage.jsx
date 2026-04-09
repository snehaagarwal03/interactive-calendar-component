import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HeroImage({ monthTheme, activeHoliday }) {
  // Use loremflickr so images actually reflect the theme keywords
  const query = activeHoliday ? activeHoliday.query : monthTheme.query;
  const keywords = query.replace(/ /g, ',');
  
  // Adding randomize timestamp query parameter so react explicitly reloads fresh images 
  // on every theme change if we want, or uniquely mapped to the string 
  // Using seed based on word count of query + length ensures stable image mapping per theme
  const uniqueSeed = query.length;
  const imageUrl = `https://loremflickr.com/800/1200/${keywords}?lock=${uniqueSeed}`;

  // Framer motion variants for smooth crossfade between images
  const fadeVariants = {
    initial: { opacity: 0, scale: 1.05 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0 }
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-gray-200">
      <AnimatePresence mode="popLayout">
        <motion.img
           key={imageUrl}
           src={imageUrl}
           alt={query}
           variants={fadeVariants}
           initial="initial"
           animate="animate"
           exit="exit"
           transition={{ duration: 0.8, ease: "easeInOut" }}
           className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </div>
  );
}
