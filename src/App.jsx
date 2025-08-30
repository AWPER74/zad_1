import React from 'react';
import Game from './components/Game/Game';

function App() {
  return (
    <div className="app" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <Game />
    </div>
  );
}

export default App;