import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '60px 20px',
        color: 'var(--text-secondary)',
        lineHeight: '1.8',
        fontSize: '1.2rem',
        textAlign: 'justify'
      }}
    >
      <h1 className="gold-gradient" style={{ textAlign: 'center', fontSize: '3.5rem', marginBottom: '40px' }}>ABOUT THE FEST</h1>
      
      <p style={{ marginBottom: '24px' }}>
        <strong style={{ color: 'white' }}>Technotsava 2026</strong> is the flagship inter-college technical fest organized by the Department of Computer Science and Engineering at SJC Institute of Technology, Chikkaballapur. With the tagline "Code. Compete. Celebrate.", the fest is a dynamic platform that brings together passionate students from various institutions to explore technology, innovation, and creativity in an engaging environment.
      </p>

      <p style={{ marginBottom: '24px' }}>
        Designed to inspire and challenge, Technotsava 2026 features a diverse lineup of events including coding competitions, debugging challenges, technical quizzes, workshops, and expert sessions. Each event is carefully curated to enhance problem-solving skills, encourage logical thinking, and provide hands-on experience with real-world technical scenarios. Participants get the opportunity to test their abilities, learn new concepts, and stay updated with the latest trends in the tech world.
      </p>

      <p style={{ marginBottom: '24px' }}>
        Beyond competitions, Technotsava fosters collaboration, networking, and idea exchange among like-minded individuals. It creates a space where students can interact with peers, mentors, and industry experts, gaining valuable insights and exposure beyond the classroom.
      </p>

      <p style={{ marginBottom: '24px' }}>
        The fest is open to undergraduate students from all disciplines who have a passion for technology and innovation. Participants can compete individually or as teams, making it inclusive for both beginners and experienced enthusiasts.
      </p>

      <p style={{ marginBottom: '24px' }}>
        Technotsava 2026 is not just an event—it is an experience that blends learning with excitement, competition with celebration, and ideas with execution. Join us to showcase your skills, challenge yourself, and be a part of an unforgettable journey into the world of technology.
      </p>

    </motion.div>
  );
}
