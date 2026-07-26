import React from 'react';

interface PomodoroCounterProps {
  count: number;
}

const PomodoroCounter: React.FC<PomodoroCounterProps> = ({ count }) => {
  return (
    <div style={{ marginTop: '20px', fontSize: '18px' }}>
      Completed pomodoros: {count}
    </div>
  );
};

export default PomodoroCounter;
