import React from 'react';

const Timer = ({ timeLeft }) => {
  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60).toString().padStart(2, '0');
    const sec = (seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
  };

  return (
    <div style={{ fontSize: '64px', margin: '20px 0' }}>
      {formatTime(timeLeft)}
    </div>
  );
};

export default Timer;