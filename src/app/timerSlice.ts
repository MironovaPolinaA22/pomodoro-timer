import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type TimerMode = 'work' | 'short' | 'long';

export interface TimerState {
  mode: TimerMode | string; 
  timeLeft: number;
  isRunning: boolean;
  completedPomodoros: number;
  showNotification: boolean;
  message: string;
}
const initialState: TimerState = {
  mode: 'work',
  timeLeft: 1500,
  isRunning: false,
  completedPomodoros: 0,
  showNotification: false,
  message: '',
};

export const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    setMode: (state, action: PayloadAction<string>) => {
      state.mode = action.payload;
      switch (action.payload) {
        case 'work':
          state.timeLeft = 1500;
          break;
        case 'short':
          state.timeLeft = 300;
          break;
        case 'long':
          state.timeLeft = 900;
          break;
        default:
          break;
      }
      state.isRunning = false;
    },
    tick: (state) => {
      if (state.timeLeft > 0) {
        state.timeLeft -= 1;
      } else {
        state.isRunning = false;
        if (state.mode === 'work') {
          state.completedPomodoros += 1;
        }
        state.showNotification = true;
        state.message = 'Время вышло!';
      }
    },
    startTimer: (state) => {
      state.isRunning = true;
    },
    pauseTimer: (state) => {
      state.isRunning = false;
    },
    resetTimer: (state) => {
      switch (state.mode) {
        case 'work':
          state.timeLeft = 1500;
          break;
        case 'short':
          state.timeLeft = 300;
          break;
        case 'long':
          state.timeLeft = 900;
          break;
        default:
          break;
      }
      state.isRunning = false;
      state.showNotification = false;
    },
    hideNotification: (state) => {
      state.showNotification = false;
      state.message = '';
    },
  },
});

export const { setMode, tick, startTimer, pauseTimer, resetTimer, hideNotification } = timerSlice.actions;

export default timerSlice.reducer;
;