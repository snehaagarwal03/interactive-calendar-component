import React from 'react';
import CalendarRoot from './components/CalendarRoot';

function App() {
  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4 sm:p-8 wood-bg">
      <div className="w-full max-w-6xl">
        <CalendarRoot />
      </div>
    </div>
  );
}

export default App;
