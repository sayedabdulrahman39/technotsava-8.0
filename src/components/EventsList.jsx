import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, X, Plus, Trash2, ArrowRight, CheckCircle, ArrowLeft } from 'lucide-react';
import { supabase } from '../supabase';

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

const getMaxMembers = (str) => {
  if (str === 'Dynamic') return 99;
  if (str.includes('-')) return parseInt(str.split('-')[1]);
  return parseInt(str);
};

export default function EventsList() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    full_name: '', email: '', phone: '', branch: '', college: '', 
    team_name: '', photo_link: '', transaction_id: ''
  });
  
  const [teamMembers, setTeamMembers] = useState([]);

  const isSolo = selectedEvent && getMaxMembers(selectedEvent.members) === 1;

  const openRegistration = (event) => {
    setSelectedEvent(event);
    setStep(1);
    setFormData({ 
      full_name: '', email: '', phone: '', branch: '', college: '', 
      team_name: '', photo_link: '', transaction_id: '' 
    });
    setTeamMembers([]);
  };

  const handleMemberChange = (index, value) => {
    const updated = [...teamMembers];
    updated[index] = value;
    setTeamMembers(updated);
  };

  const addMemberField = () => {
    setTeamMembers([...teamMembers, '']);
  };

  const removeMemberField = (index) => {
    setTeamMembers(teamMembers.filter((_, i) => i !== index));
  };

  const handleDetailsSubmit = (e) => {
    e.preventDefault();
    setStep(2); // Move to QR Code Step
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEvent) return;

    try {
      const payload = {
        full_name: formData.full_name,
        email: formData.email, 
        phone: formData.phone, 
        branch: formData.branch,
        college: formData.college, 
        photo_link: formData.photo_link, 
        transaction_id: formData.transaction_id,
        member_count: isSolo ? 1 : (teamMembers.length + 1)
      };

      if (!isSolo) {
        payload.team_name = formData.team_name;
        payload.team_members = teamMembers.filter(m => m.trim() !== '');
      }

      const { error } = await supabase.from(selectedEvent.id).insert([payload]);
      
      if (error) throw error;
      alert('Registration Successful for ' + selectedEvent.title);
      setSelectedEvent(null);
    } catch (error) {
      alert('Error registering: ' + error.message);
    }
  };

  // Animation variants for sliding form steps
  const variants = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } }
  };

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', overflowX: 'hidden' }}>
      
      {/* --- THE STRAIGHT GLOWING CORE --- */}
      <div style={{ 
        position: 'absolute', 
        left: '50%', 
        transform: 'translateX(-50%)',
        top: '50px',
        bottom: 0, 
        width: '6px', 
        background: 'var(--gold)',
        boxShadow: '0 0 25px 8px rgba(201, 168, 76, 0.7)',
        zIndex: 0, 
        pointerEvents: 'none',
        borderRadius: '4px'
      }} />

      <div style={{ display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 10, width: '100%' }}>
        {EVENTS.map((ev, i) => {
          const isLeft = i % 2 === 0;
          return (
             <motion.div
               key={ev.id}
               initial={{ opacity: 0, scale: 0.8, y: 100 }}
               whileInView={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.8, y: -100 }}
               viewport={{ once: false, margin: '-20%' }}
               transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
               style={{
                 marginBottom: '120px', 
                 display: 'flex', 
                 justifyContent: isLeft ? 'flex-end' : 'flex-start',
                 width: '50%', 
                 alignSelf: isLeft ? 'flex-start' : 'flex-end',
                 paddingRight: isLeft ? '80px' : '0px',
                 paddingLeft: !isLeft ? '80px' : '0px',
                 position: 'relative',
                 zIndex: 10
               }}
             >
               {/* HORIZONTAL BRANCH CONNECTOR */}
               <div style={{
                 position: 'absolute',
                 top: '50%',
                 transform: 'translateY(-50%)',
                 width: '80px',
                 height: '4px',
                 background: 'var(--gold)',
                 boxShadow: '0 0 20px 5px rgba(201, 168, 76, 0.7)',
                 borderRadius: '2px',
                 zIndex: 0,
                 ...(isLeft ? { right: 0 } : { left: 0 })
               }} />

               <motion.div 
                 className="card"
                 whileHover={{ y: -20, rotateX: 6, rotateY: isLeft ? 6 : -6, scale: 1.05 }}
                 style={{
                   width: '100%', maxWidth: '500px', height: '350px', display: 'flex', flexDirection: 'column',
                   justifyContent: 'space-between', cursor: 'pointer',
                   boxShadow: '0 20px 50px rgba(0,0,0,0.8)', perspective: '1000px',
                   background: 'rgba(10, 10, 10, 0.8)', backdropFilter: 'blur(10px)',
                   zIndex: 2
                 }}
               >
                 <div>
                   <h3 className="gold-text" style={{ fontSize: '2.5rem', marginBottom: '16px', letterSpacing: '2px' }}>{ev.title}</h3>
                   <div style={{ display: 'inline-block', background: 'rgba(201, 168, 76, 0.2)', padding: '6px 16px', borderRadius: '20px', color: 'var(--gold)', marginBottom: '24px', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px' }}>
                     Allowed Members: {ev.members}
                   </div>
                   <p className="event-desc" style={{ color: '#E2E8F0', fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '32px' }}>
                     {ev.desc}
                   </p>
                 </div>
                 <button className="button-primary" onClick={() => openRegistration(ev)} style={{ width: '100%', fontSize: '1.2rem', padding: '20px' }}>
                   SECURE YOUR SPOT
                 </button>
               </motion.div>
             </motion.div>
          );
        })}
      </div>

      {/* Multi-Step Dynamic Registration Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="modal-overlay"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
              className="card" 
              style={{ width: '90%', maxWidth: '700px', minHeight: '500px', maxHeight: '90vh', overflowY: 'auto', position: 'relative', overflowX: 'hidden' }}
            >
              <button onClick={() => setSelectedEvent(null)} style={{ position: 'absolute', top: '24px', right: '24px', background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', zIndex: 50 }}>
                <X size={32} />
              </button>
              
              {/* Progress Indicator */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', justifyContent: 'center' }}>
                <div style={{ height: '4px', flex: 1, background: step >= 1 ? 'var(--gold)' : 'rgba(255,255,255,0.1)', borderRadius: '2px', transition: 'all 0.3s' }} />
                <div style={{ height: '4px', flex: 1, background: step >= 2 ? 'var(--gold)' : 'rgba(255,255,255,0.1)', borderRadius: '2px', transition: 'all 0.3s' }} />
                <div style={{ height: '4px', flex: 1, background: step >= 3 ? 'var(--gold)' : 'rgba(255,255,255,0.1)', borderRadius: '2px', transition: 'all 0.3s' }} />
              </div>

              <AnimatePresence mode="wait">
                
                {/* STEP 1: PERSONAL DETAILS */}
                {step === 1 && (
                  <motion.div key="step1" variants={variants} initial="initial" animate="animate" exit="exit" style={{ width: '100%' }}>
                    <h2 className="gold-gradient" style={{ marginBottom: '12px', fontSize: '2rem' }}>Event Details</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.1rem' }}>Enter your accurate institutional metrics to proceed.</p>
                    
                    <form onSubmit={handleDetailsSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {isSolo ? (
                        <input required type="text" placeholder="Full Name" className="input-field" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} />
                      ) : (
                        <>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <input required type="text" placeholder="Team Name" className="input-field" value={formData.team_name} onChange={e => setFormData({...formData, team_name: e.target.value})} />
                            <input required type="text" placeholder="Team Leader Name" className="input-field" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} />
                          </div>
                          {teamMembers.map((member, index) => (
                            <div key={index} style={{ display: 'flex', gap: '10px' }}>
                              <input 
                                required type="text" placeholder={`Team Member ${index + 1} Name`} 
                                className="input-field" value={member} 
                                onChange={(e) => handleMemberChange(index, e.target.value)} 
                              />
                              <button type="button" onClick={() => removeMemberField(index)} style={{ background: 'rgba(255,0,0,0.2)', border: 'none', color: 'pink', borderRadius: '8px', padding: '0 16px', cursor: 'pointer', marginBottom: '16px' }}>
                                <Trash2 size={20} />
                              </button>
                            </div>
                          ))}
                          {(teamMembers.length + 1) < getMaxMembers(selectedEvent.members) && (
                            <button type="button" onClick={addMemberField} className="button-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
                              <Plus size={18} /> Add Team Member
                            </button>
                          )}
                        </>
                      )}

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <input required type="email" placeholder="Email Address" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                        <input required type="tel" placeholder="Phone Number" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <input required type="text" placeholder="Engineering Branch" className="input-field" value={formData.branch} onChange={e => setFormData({...formData, branch: e.target.value})} />
                        <input required type="text" placeholder="College/University Name" className="input-field" value={formData.college} onChange={e => setFormData({...formData, college: e.target.value})} />
                      </div>
                      
                      <button type="submit" className="button-primary" style={{ marginTop: '24px', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                        PROCEED TO PAYMENT <ArrowRight size={20} />
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* STEP 2: ANIMATED QR SCAN */}
                {step === 2 && (
                  <motion.div key="step2" variants={variants} initial="initial" animate="animate" exit="exit" style={{ width: '100%', textAlign: 'center' }}>
                    <h2 className="gold-text" style={{ marginBottom: '12px', fontSize: '2rem' }}>Scan To Pay</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '1.1rem' }}>Use any UPI app on your device to complete the transaction.</p>
                    
                    <motion.div 
                       initial={{ scale: 0, rotateY: 180 }}
                       animate={{ scale: 1, rotateY: 0 }}
                       transition={{ type: 'spring', damping: 15, delay: 0.2 }}
                       style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}
                    >
                      <div style={{ width: '300px', background: '#fff', padding: '16px', borderRadius: '16px', boxShadow: '0 0 40px rgba(201, 168, 76, 0.4)' }}>
                        <img 
                          src={EVENTS.findIndex(e => e.id === selectedEvent.id) < 6 ? '/qr1.jpeg' : '/qr2.jpeg'} 
                          alt="Payment QR Code" 
                          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '8px' }} 
                        />
                      </div>
                    </motion.div>

                    <div style={{ display: 'flex', gap: '16px' }}>
                      <button type="button" className="button-outline" onClick={() => setStep(1)} style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
                        <ArrowLeft size={20} />
                      </button>
                      <button type="button" className="button-primary" onClick={() => setStep(3)} style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flex: 4 }}>
                        <CheckCircle size={20} /> I HAVE SECURED PAYMENT
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: TRANSACTION VERIFICATION */}
                {step === 3 && (
                  <motion.div key="step3" variants={variants} initial="initial" animate="animate" exit="exit" style={{ width: '100%' }}>
                    <h2 className="gold-gradient" style={{ marginBottom: '12px', fontSize: '2rem' }}>Final Verification</h2>
                   <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.1rem' }}>Submit your transaction metadata to complete your system entry.</p>
                    
                    <form onSubmit={handleFinalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'white', fontWeight: 'bold' }}>Transaction / UPI Reference ID</label>
                        <input required type="text" placeholder="e.g. 320491820491" className="input-field" style={{ margin: 0 }} value={formData.transaction_id} onChange={e => setFormData({...formData, transaction_id: e.target.value})} />
                      </div>
                      
                      <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'white', fontWeight: 'bold' }}>Payment Screenshot (Google Drive/Cloud Link)</label>
                        <input required type="url" placeholder="https://drive.google.com/..." className="input-field" style={{ margin: 0 }} value={formData.photo_link} onChange={e => setFormData({...formData, photo_link: e.target.value})} />
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px' }}>Ensure link access is set to 'Anyone with the link'</p>
                      </div>

                      <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                        <button type="button" className="button-outline" onClick={() => setStep(2)} style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
                          <ArrowLeft size={20} />
                        </button>
                        <button type="submit" className="button-primary" style={{ padding: '20px', flex: 4 }}>
                          VERIFY & REGISTER
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
                
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
