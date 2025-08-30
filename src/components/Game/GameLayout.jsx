import React from 'react';
import PropTypes from 'prop-types';
import Information from '../Information/Information.jsx';
import Field from '../Field/Field.jsx';

const GameLayout = ({ onRestart }) => {
  return (
    <div className="game">
      <h1>Крестики-Нолики</h1>
      <Information />
      <Field />
      <button 
        className="restart-button" 
        onClick={onRestart}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Начать заново
      </button>
    </div>
  );
};

GameLayout.propTypes = {
  onRestart: PropTypes.func.isRequired
};

export default GameLayout;