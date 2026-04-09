import React, { useState, useEffect } from 'react';

export default function NotesPane({ theme, monthKey, placeholder }) {
  const [note, setNote] = useState('');

  // Hydrate note from local storage when month changes
  useEffect(() => {
    const saved = localStorage.getItem(`cal-note-${monthKey}`);
    if (saved !== null) {
      setNote(saved);
    } else {
      setNote('');
    }
  }, [monthKey]);

  // Save note to localstorage on change
  const handleChange = (e) => {
    const val = e.target.value;
    setNote(val);
    localStorage.setItem(`cal-note-${monthKey}`, val);
  };

  return (
    <div className="w-full flex-shrink-0 relative">
      <div className="flex items-center gap-2 mb-2">
        {/* Aesthetic ruled lines wrapper icon */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: theme.primary }}>
          <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
          <path d="M2 2l7.586 7.586"></path>
          <circle cx="11" cy="11" r="2"></circle>
        </svg>
        <span className="font-bold text-sm uppercase tracking-widest" style={{ color: theme.primary }}>
          Notes
        </span>
      </div>
      
      {/* Container simulating ruled notebook paper lines via CSS repeating gradients */}
      <div className="relative w-full rounded-md bg-transparent h-40">
        {/* Ruled lines background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none rounded-md" 
          style={{
            backgroundImage: `repeating-linear-gradient(transparent, transparent 31px, ${theme.primary} 32px)`,
            backgroundPosition: '0 0'
          }}
        />
        <textarea
          value={note}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full h-full p-2 bg-transparent resize-none leading-[32px] focus:outline-none placeholder-opacity-50"
          style={{ 
            color: theme.text === '#ffffff' ? '#e2e8f0' : '#334155'  // Make sure it's readable over the lines
          }}
        />
      </div>
    </div>
  );
}
