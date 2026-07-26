import React from 'react';

const PomodoroCounter = ({ count }) => {
  return (
    <div style={{ marginTop: '20px', fontSize: '18px' }}>
      Completed pomodoros: {count}
    </div>
  );
};

export default PomodoroCounter;