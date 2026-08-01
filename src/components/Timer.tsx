import React from 'react';

type TimerProps = {
  timeLeft: number;
};

const formatTime = (seconds: number) => {
  const min = Math.floor(seconds / 60).toString().padStart(2, '0');
  const sec = (seconds % 60).toString().padStart(2, '0');
  return `${min}:${sec}`;
};

const Timer = ({ timeLeft }: TimerProps) => {
  return (
    <div style={{ fontSize: '64px', margin: '20px 0' }}>
      {formatTime(timeLeft)}
    </div>
  );
};

export default Timer;