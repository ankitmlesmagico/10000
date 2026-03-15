import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TimerState {
  isRunning: boolean;
  activeSessionSeconds: number;
  startTime: number | null;
  pausedSeconds: number;
  category: string;
  description: string;
}

const initialState: TimerState = {
  isRunning: false,
  activeSessionSeconds: 0,
  startTime: null,
  pausedSeconds: 0,
  category: 'Hacking',
  description: '',
};

const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    startTimer: (state) => {
      state.isRunning = true;
      state.startTime = Date.now() - (state.pausedSeconds * 1000);
    },
    pauseTimer: (state) => {
      state.isRunning = false;
      state.pausedSeconds = state.activeSessionSeconds;
    },
    stopTimer: (state) => {
      state.isRunning = false;
      state.activeSessionSeconds = 0;
      state.startTime = null;
      state.pausedSeconds = 0;
      state.category = 'Coding';
      state.description = '';
    },
    updateActiveSeconds: (state, action: PayloadAction<number>) => {
      state.activeSessionSeconds = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },
    setDescription: (state, action: PayloadAction<string>) => {
      state.description = action.payload;
    },
  },
});

export const { startTimer, pauseTimer, stopTimer, updateActiveSeconds, setCategory, setDescription } = timerSlice.actions;
export default timerSlice.reducer;
