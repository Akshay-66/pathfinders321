import React, { useState } from 'react';
import { UserContext } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserContext | null>(null);

  return (
    <div style={{ padding: '20px' }}>
      <h1>🚀 PATHFINDER</h1>
      <p>AI-powered learning system - Ready for Vercel!</p>
    </div>
  );
};

export default App;