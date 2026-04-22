import React from 'react';
import EventsList from '../components/EventsList';

export default function Events() {
  return (
    <div style={{ width: '100%' }}>
      <h1 className="gold-gradient" style={{ textAlign: 'center', fontSize: '3.5rem', marginTop: '60px', marginBottom: '20px' }}>
        THE HIGHWAY
      </h1>
      <EventsList />
    </div>
  );
}
