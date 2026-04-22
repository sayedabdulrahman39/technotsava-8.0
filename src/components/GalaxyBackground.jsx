import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function GalaxyBackground() {
  const stars1 = useMemo(() => Array.from({length: 150}).map(() => ({
    left: Math.random() * 100 + 'vw', 
    top: Math.random() * 100 + 'vh', 
    size: Math.random() * 2 + 1,
    duration: Math.random() * 3 + 2
  })), []);
  
  const stars2 = useMemo(() => Array.from({length: 30}).map(() => ({
    left: Math.random() * 100 + 'vw', 
    top: Math.random() * 100 + 'vh', 
    size: Math.random() * 3 + 2,
    duration: Math.random() * 5 + 4
  })), []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -2, background: 'radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%)', overflow: 'hidden' }}>
      
      {/* Tiny Twinkling Stars */}
      {stars1.map((s, i) => (
        <motion.div key={i}
          animate={{ opacity: [0.1, 1, 0.1] }}
          transition={{ duration: s.duration, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', left: s.left, top: s.top, width: s.size, height: s.size, background: '#fff', borderRadius: '50%' }}
        />
      ))}
      
      {/* Floating glowing stars */}
      {stars2.map((s, i) => (
        <motion.div key={'large-'+i}
          animate={{ opacity: [0.3, 0.9, 0.3], y: [0, -10, 0] }}
          transition={{ duration: s.duration, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', left: s.left, top: s.top, width: s.size, height: s.size, background: '#F0C96A', borderRadius: '50%', boxShadow: '0 0 8px #F0C96A' }}
        />
      ))}

    </div>
  )
}
