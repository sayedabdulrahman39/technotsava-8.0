import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import { ArrowLeft, Download, LogIn, Database, Shield, Trash2 } from 'lucide-react';

const EVENTS = [
  { id: 'hackathon', title: 'Hackathon' },
  { id: 'debugging', title: 'Debugging' },
  { id: 'tech_quiz', title: 'Tech Quiz' },
  { id: 'tech_debate', title: 'Tech Debate' },
  { id: 'logo_designing', title: 'Logo Designing' },
  { id: 'content_creation', title: 'Content Creation' },
  { id: 'cooking_without_fire', title: 'Cooking without fire' },
  { id: 'e_sports', title: 'E-Sports' },
  { id: 'cyber_security', title: 'Cyber Security' },
  { id: 'prompt_engineering', title: 'Prompt Engineering' },
  { id: 'treasure_hunt', title: 'Treasure Hunt' },
  { id: 'whisper_in_silence', title: 'Whisper in Silence' }
];

export default function Admin() {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [selectedEvent, setSelectedEvent] = useState(EVENTS[0].id);
  const [eventData, setEventData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      loadData(selectedEvent);
    }
  }, [session, selectedEvent]);

  const loadData = async (eventId) => {
    setIsLoading(true);
    const { data, error } = await supabase.from(eventId).select('*').order('created_at', { ascending: false });
    if (error) {
      console.error(error);
      alert('Failed to load data. Make sure you are using the Super Admin account.');
      setEventData([]);
    } else {
      setEventData(data);
    }
    setIsLoading(false);
  };

  const handleDelete = async (rowId) => {
    if (!window.confirm('Are you absolutely sure you want to permanently delete this registration?')) return;
    
    setIsLoading(true);
    const { error } = await supabase.from(selectedEvent).delete().eq('id', rowId);
    if (error) {
       alert('Error deleting registration: ' + error.message);
    } else {
       setEventData(prev => prev.filter(row => row.id !== rowId));
    }
    setIsLoading(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const exportToExcel = () => {
    if (eventData.length === 0) {
      alert('No data to export!');
      return;
    }
    
    // Flatten JSONB members for Excel 
    const flattenedData = eventData.map(row => {
      const flattened = {
        'Team Name': row.team_name || 'N/A',
        'Lead/Full Name': row.full_name || 'N/A',
        'Email': row.email,
        'Phone': row.phone,
        'College': row.college,
        'Branch': row.branch,
        'Total Members': row.member_count || 1,
        'Transaction ID': row.transaction_id,
        'Photo Link': row.photo_link,
        'Registration Date': new Date(row.created_at).toLocaleString()
      };
      
      if (row.team_members && Array.isArray(row.team_members)) {
        row.team_members.forEach((member, i) => {
          flattened[`Member ${i + 1}`] = member;
        });
      }
      return flattened;
    });

    const ws = XLSX.utils.json_to_sheet(flattenedData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Registrations");
    XLSX.writeFile(wb, `${selectedEvent}_registrations.xlsx`);
  };

  if (!session) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <button onClick={() => navigate('/')} style={{ position: 'absolute', top: '20px', left: '20px', background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ArrowLeft /> Back
        </button>
        <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <Shield size={48} color="#C9A84C" />
            <h2 className="gold-text" style={{ marginTop: '16px' }}>SUPER ADMIN ACCESS</h2>
          </div>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <input type="email" placeholder="Email (kingprince20055@gmail.com)" className="input-field" value={email} onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" className="input-field" value={password} onChange={e => setPassword(e.target.value)} required />
            <button type="submit" className="button-primary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}><LogIn size={18} /> LOGIN</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <div style={{ width: '280px', height: '100%', borderRight: '1px solid rgba(255,255,255,0.1)', background: 'var(--dark-surface)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 className="gold-gradient" style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={24} /> ADMIN DASHBOARD
          </h2>
        </div>
        <div style={{ padding: '16px', flex: 1, overflowY: 'auto' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Events</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {EVENTS.map(ev => (
              <button 
                key={ev.id} 
                onClick={() => setSelectedEvent(ev.id)}
                style={{
                  background: selectedEvent === ev.id ? 'rgba(201, 168, 76, 0.1)' : 'transparent',
                  color: selectedEvent === ev.id ? 'var(--gold)' : 'white',
                  border: selectedEvent === ev.id ? '1px solid var(--gold)' : '1px solid transparent',
                  padding: '12px 16px',
                  borderRadius: '6px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '1rem'
                }}
              >
                {ev.title}
              </button>
            ))}
          </div>
        </div>
        <div style={{ padding: '24px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button className="button-outline" style={{ width: '100%' }} onClick={handleLogout}>Log Out</button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
           <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
             <button onClick={() => navigate('/')} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
               <ArrowLeft />
             </button>
             <h1 style={{ fontSize: '2.5rem' }}>{EVENTS.find(e => e.id === selectedEvent)?.title} Registrations</h1>
           </div>
           
           <button onClick={exportToExcel} className="button-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <Download size={18} /> EXCEL (.xlsx)
           </button>
        </div>

        {/* Data Table */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {isLoading ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--gold)' }}>Loading data...</div>
          ) : eventData.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>No registrations found for this event.</div>
          ) : (
             <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>Team Name</th>
                    <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>Full / Lead Name</th>
                    <th style={{ padding: '16px' }}>Team Members</th>
                    <th style={{ padding: '16px' }}>Email</th>
                    <th style={{ padding: '16px' }}>Phone</th>
                    <th style={{ padding: '16px' }}>College</th>
                    <th style={{ padding: '16px' }}>Transaction ID</th>
                    <th style={{ padding: '16px' }}>Photo Link</th>
                    <th style={{ padding: '16px', textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {eventData.map(row => (
                    <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '16px' }}>{row.team_name || '-'}</td>
                      <td style={{ padding: '16px' }}>{row.full_name || '-'}</td>
                      <td style={{ padding: '16px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {row.team_members && row.team_members.length > 0 
                          ? row.team_members.map((m,i)=> <div key={i}>{m}</div>) 
                          : '-'}
                      </td>
                      <td style={{ padding: '16px' }}>{row.email}</td>
                      <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>{row.phone}</td>
                      <td style={{ padding: '16px' }}>{row.college}</td>
                      <td style={{ padding: '16px', fontFamily: 'monospace' }}>{row.transaction_id}</td>
                      <td style={{ padding: '16px' }}>
                        {row.photo_link ? (
                          <a href={row.photo_link} target="_blank" rel="noreferrer" style={{ color: 'var(--gold)' }}>View Drive</a>
                        ) : '-'}
                      </td>
                      <td style={{ padding: '16px', textAlign: 'center' }}>
                         <button onClick={() => handleDelete(row.id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '8px', borderRadius: '4px', display: 'flex', justifyContent: 'center', width: '100%' }}>
                            <Trash2 size={20} />
                         </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
