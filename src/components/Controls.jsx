import React from 'react';

const Controls = ({ onStart, onPause, onReset, isRunning }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <button onClick={onStart} disabled={isRunning} style={{ marginRight: '10px' }}>
        Старт
      </button>
      
      <button onClick={onPause} disabled={!isRunning} style={{ marginRight: '10px' }}>
        Пауза
      </button>
      
      <button onClick={onReset}>Сброс</button>
    </div>
  );
};

export default Controls;