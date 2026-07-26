import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './App.css';

import Timer from './components/Timer';
import Controls from './components/Controls';
import Modes from './components/Modes';
import PomodoroCounter from './components/PomodoroCounter';
import Notification from './components/Notification';

import {
  setMode,
  startTimer,
  pauseTimer,
  resetTimer,
  tick,
  hideNotification,
} from './app/timerSlice';

function App() {
  const dispatch = useDispatch();
  const {
    timeLeft,
    isRunning,
    completedPomodoros,
    showNotification,
    message
  } = useSelector((state) => state.timer);

  useEffect(() => {
    let timerId;
    if (isRunning) {
      timerId = setInterval(() => {
        dispatch(tick());
      }, 1000);
    }
    return () => clearInterval(timerId);
  }, [isRunning, dispatch]);

  useEffect(() => {
  }, [showNotification]);

  const handleCloseNotification = () => {
    dispatch(hideNotification());
  };

  const handleModeChange = (newMode) => {
    dispatch(setMode(newMode));
  };
  const handleStart = () => dispatch(startTimer());
  const handlePause = () => dispatch(pauseTimer());
  const handleReset = () => dispatch(resetTimer());

  return (
    <div className="app-container">
      <h1>Pomodoro Timer</h1>
      {showNotification && (
        <Notification message={message} onClose={handleCloseNotification} />
      )}
      <Modes onChangeMode={handleModeChange} />
      <Timer timeLeft={timeLeft} />
      <Controls
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
        isRunning={isRunning}
      />
      <PomodoroCounter count={completedPomodoros} />
    </div>
  );
}

export default App;