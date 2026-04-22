import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const EVENTS = [
  { id: 'hackathon', title: 'Hackathon', members: '2-4', desc: 'Build robust software solutions under pressure. Innovate and dominate the code.' },
  { id: 'debugging', title: 'Debugging', members: '1', desc: 'Find and fix bugs in complex source code. Only the sharpest logic survives.' },
  { id: 'tech_quiz', title: 'Tech Quiz', members: '2', desc: 'Test your knowledge across various modern tech domains and computer science trivia.' },
  { id: 'tech_debate', title: 'Tech Debate', members: '2', desc: 'Argue for or against trending and controversial tech topics in front of a live panel.' },
  { id: 'logo_designing', title: 'Logo Designing', members: '1', desc: 'Showcase your raw creativity and branding vision using modern design tools.' },
  { id: 'content_creation', title: 'Content Creation', members: '2-4', desc: 'Produce compelling digital content and media targeting the modern internet generation.' },
  { id: 'cooking_without_fire', title: 'Cooking without fire', members: '2', desc: 'Prep delicious, inventive meals utilizing zero heat and sheer creativity.' },
  { id: 'e_sports', title: 'E-Sports', members: '4', desc: 'Compete in ultimate gaming tournaments. Coordination and reflexes are key.' },
  { id: 'cyber_security', title: 'Cyber Security', members: 'Dynamic', desc: 'Hack and secure systems in a simulated, high-stakes live environment.' },
  { id: 'prompt_engineering', title: 'Prompt Engineering', members: '2', desc: 'Master AI limits by crafting the absolute perfect linguistic prompts.' },
  { id: 'treasure_hunt', title: 'Treasure Hunt', members: '4', desc: 'Solve cryptic clues distributed across the entire campus. Speed is everything.' },
  { id: 'whisper_in_silence', title: 'Whisper in Silence', members: '3', desc: 'Test your communication and mind-reading skills entirely without spoken words.' }
];

export default function Home() {
  const navigate = useNavigate();
  const text = "TECHNOTSAVA 8.0";
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 * i },
    }),
  };

  const child = {
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 200 } },
    hidden: { opacity: 0, y: 20, transition: { type: 'spring', damping: 12, stiffness: 200 } },
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'center', position: 'relative' }}>
      
      {/* Hero Region with Aurora Video Background */}
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', width: '100%' }}>
        
        {/* Aurora Video — locked to hero only */}
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
            opacity: 0.45,
            pointerEvents: 'none',
            mixBlendMode: 'screen'
          }}
        >
          <source src="/aurora.mp4" type="video/mp4" />
        </video>
        <motion.div
          style={{ overflow: 'hidden', display: 'flex', fontSize: '6vw', fontWeight: 900, letterSpacing: '6px', textTransform: 'uppercase', marginBottom: '10px', position: 'relative', zIndex: 1 }}
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {Array.from(text).map((letter, index) => (
            <motion.span 
              variants={child} 
              key={index} 
              className="gold-gradient" 
              style={{ display: 'inline-block', marginRight: letter === ' ' ? '3vw' : '0' }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', letterSpacing: '2px', textAlign: 'center', position: 'relative', zIndex: 1 }}
        >
          Where innovation meets execution. Prepare to disrupt the future.
        </motion.p>
      </div>

      {/* Static Grid Events Preview */}
      <div style={{ width: '100%', maxWidth: '1400px', padding: '40px 20px', marginBottom: '80px' }}>
        <h2 className="gold-gradient" style={{ fontSize: '3rem', marginBottom: '40px', textAlign: 'center' }}>EXPLORE OUR EVENTS</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '24px',
          width: '100%' 
        }}>
          {EVENTS.map((ev, i) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="card"
              style={{
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'space-between',
                padding: '24px',
                minHeight: '250px',
                background: 'rgba(20, 20, 20, 0.6)',
                border: '1px solid rgba(201, 168, 76, 0.2)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                cursor: 'pointer'
              }}
            >
              <div>
                <h3 className="gold-text" style={{ fontSize: '1.5rem', marginBottom: '12px' }}>{ev.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '20px' }}>
                  {ev.desc}
                </p>
              </div>
              <button 
                className="button-outline" 
                onClick={() => navigate('/events')} 
                style={{ width: '100%', padding: '12px', fontSize: '1rem' }}
              >
                EXPLORE
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
