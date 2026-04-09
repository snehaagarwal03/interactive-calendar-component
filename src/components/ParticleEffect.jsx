import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ParticleEffect({ type }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate particle configuration based on type
    const count = type === 'snow' ? 50 : 30;
    
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage string
      y: type === 'snow' ? -10 + Math.random() * -50 : 50 + Math.random() * 20,
      scale: 0.5 + Math.random() * 1.5,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
    }));
    
    setParticles(newParticles);
  }, [type]);

  if (!particles.length) return null;

  return (
    <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden">
      {particles.map(p => {
        
        let content = "✨";
        let animation = {};
        
        if (type === 'sparkles') {
           content = "✨";
           animation = {
             y: [p.y + "%", (p.y - 40) + "%"],
             opacity: [0, 1, 0],
             scale: [0, p.scale, 0],
           };
        } else if (type === 'snow') {
           content = "❄️";
           animation = {
             y: [p.y + "%", (p.y + 150) + "%"],
             x: [p.x + "%", (p.x + (Math.random() * 20 - 10)) + "%"],
             opacity: [0, 0.8, 0],
             rotate: [0, 360],
           };
        } else if (type === 'confetti') {
           content = ["🎉", "🎊", "✨", "🎵"][Math.floor(Math.random() * 4)];
           animation = {
             y: ["-10%", "110%"],
             x: [p.x + "%", (p.x + (Math.random() * 40 - 20)) + "%"],
             opacity: [1, 1, 0],
             rotate: [0, 720],
           };
        } else if (type === 'tricolor') {
           const colors = ["bg-orange-500", "bg-white", "bg-green-500"];
           const color = colors[Math.floor(Math.random() * 3)];
           content = <div className={`w-3 h-3 rounded-full ${color} shadow-sm`} />;
           animation = {
             y: ["100%", "-20%"],
             x: [p.x + "%", (p.x + (Math.random() * 30 - 15)) + "%"],
             opacity: [0, 1, 0],
           };
        } else if (type === 'rainbow_splash') {
           const colors = ["bg-pink-500", "bg-purple-500", "bg-yellow-400", "bg-blue-400"];
           const color = colors[Math.floor(Math.random() * 4)];
           content = <div className={`w-4 h-4 rounded-full ${color} shadow-md blur-[1px]`} />;
           animation = {
             scale: [0, p.scale * 2, 0],
             opacity: [1, 0.8, 0],
             y: [ "50%", (50 + (Math.random() * 60 - 30)) + "%" ],
             x: [ "50%", (50 + (Math.random() * 60 - 30)) + "%" ],
           };
        }

        return (
          <motion.div
            key={p.id}
            className="absolute drop-shadow-lg text-lg"
            initial={{ 
               x: type !== 'rainbow_splash' ? p.x + '%' : '50%', 
               y: type !== 'rainbow_splash' ? p.y + '%' : '50%',
               opacity: 0, 
               scale: 0 
            }}
            animate={animation}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeOut"
            }}
          >
            {content}
          </motion.div>
        );
      })}
    </div>
  );
}
