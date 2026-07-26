import React from 'react';

const Modes = ({ onChangeMode }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <button onClick={() => onChangeMode('work')}>Работа</button>
      <button onClick={() => onChangeMode('short')}>Короткий перерыв</button>
      <button onClick={() => onChangeMode('long')}>Длинный перерыв</button>
    </div>
  );
};

export default Modes;