import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Log {
  id: string;
  date: string;
  durationInSeconds: number;
  category: string;
  description: string;
}

export interface Milestone {
  id: string;
  hours: number;
  label: string;
  isCustom: boolean;
  achieved: boolean;
}

export interface Streaks {
  currentStreak: number;
  longestStreak: number;
  lastLogDate: string | null;
}

interface TrackerState {
  totalSeconds: number;
  logs: Log[];
  milestones: Milestone[];
  streaks: Streaks;
  categories: string[];
}

export const INITIAL_CATEGORIES = ['Hacking', 'Labs', 'Articles'];

const initialState: TrackerState = {
  totalSeconds: 0,
  logs: [],
  milestones: [
    { id: '1', hours: 100, label: 'Level 1: Novice', isCustom: false, achieved: false },
    { id: '2', hours: 500, label: 'Level 2: Beginner', isCustom: false, achieved: false },
    { id: '3', hours: 1000, label: 'Level 3: Learner', isCustom: false, achieved: false },
    { id: '4', hours: 2000, label: 'Level 4: Practitioner', isCustom: false, achieved: false },
    { id: '5', hours: 3000, label: 'Level 5: Intermediate', isCustom: false, achieved: false },
    { id: '6', hours: 4500, label: 'Level 6: Skilled', isCustom: false, achieved: false },
    { id: '7', hours: 6000, label: 'Level 7: Advanced', isCustom: false, achieved: false },
    { id: '8', hours: 7500, label: 'Level 8: Proficient', isCustom: false, achieved: false },
    { id: '9', hours: 9000, label: 'Level 9: Expert', isCustom: false, achieved: false },
    { id: '10', hours: 10000, label: 'Level 10: Master', isCustom: false, achieved: false },
  ],
  streaks: {
    currentStreak: 0,
    longestStreak: 0,
    lastLogDate: null,
  },
  categories: INITIAL_CATEGORIES,
};

const calculateStreaks = (logs: Log[], lastLogDate: string | null) => {
  if (logs.length === 0) {
    return { currentStreak: 0, longestStreak: 0, lastLogDate: null };
  }

  const sortedLogs = [...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const uniqueDates = Array.from(new Set(sortedLogs.map(log => log.date.split('T')[0])));
  
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 1;
  
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  if (uniqueDates[0] === today || uniqueDates[0] === yesterday) {
    currentStreak = 1;
    
    for (let i = 1; i < uniqueDates.length; i++) {
      const prevDate = new Date(uniqueDates[i - 1]);
      const currDate = new Date(uniqueDates[i]);
      const diffDays = Math.floor((prevDate.getTime() - currDate.getTime()) / 86400000);
      
      if (diffDays === 1) {
        currentStreak++;
        tempStreak++;
      } else {
        break;
      }
    }
  }
  
  tempStreak = 1;
  for (let i = 1; i < uniqueDates.length; i++) {
    const prevDate = new Date(uniqueDates[i - 1]);
    const currDate = new Date(uniqueDates[i]);
    const diffDays = Math.floor((prevDate.getTime() - currDate.getTime()) / 86400000);
    
    if (diffDays === 1) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 1;
    }
  }
  
  longestStreak = Math.max(longestStreak, currentStreak, 1);
  
  return {
    currentStreak,
    longestStreak,
    lastLogDate: sortedLogs[0].date,
  };
};

const trackerSlice = createSlice({
  name: 'tracker',
  initialState,
  reducers: {
    addLog: (state, action: PayloadAction<Omit<Log, 'id'>>) => {
      const newLog: Log = {
        ...action.payload,
        id: Date.now().toString(),
      };
      if (!state.logs) state.logs = [];
      state.logs.push(newLog);
      state.totalSeconds = (state.totalSeconds || 0) + action.payload.durationInSeconds;
      
      const totalHours = state.totalSeconds / 3600;
      state.milestones = (state.milestones || initialState.milestones).map(m => ({
        ...m,
        achieved: totalHours >= m.hours,
      }));
      
      state.streaks = calculateStreaks(state.logs, state.streaks.lastLogDate);
    },
    deleteLog: (state, action: PayloadAction<string>) => {
      if (!state.logs) state.logs = [];
      const log = state.logs.find(l => l.id === action.payload);
      if (log) {
        state.totalSeconds = Math.max(0, (state.totalSeconds || 0) - log.durationInSeconds);
        state.logs = state.logs.filter(l => l.id !== action.payload);
        state.streaks = calculateStreaks(state.logs, (state.streaks && state.streaks.lastLogDate) || null);
      }
    },
    addMilestone: (state, action: PayloadAction<Omit<Milestone, 'id' | 'achieved'>>) => {
      const newMilestone: Milestone = {
        ...action.payload,
        id: Date.now().toString(),
        achieved: state.totalSeconds / 3600 >= action.payload.hours,
      };
      if (!state.milestones) state.milestones = [...initialState.milestones];
      state.milestones.push(newMilestone);
      state.milestones.sort((a, b) => a.hours - b.hours);
    },
    addCategory: (state, action: PayloadAction<string>) => {
      if (!state.categories) state.categories = [...initialState.categories];
      if (!state.categories.includes(action.payload)) {
        state.categories.push(action.payload);
      }
    },
    removeCategory: (state, action: PayloadAction<string>) => {
      if (!state.categories) state.categories = [...initialState.categories];
      if (state.categories.length > 1) {
        state.categories = state.categories.filter(c => c !== action.payload);
      }
    },
    importState: (state, action: PayloadAction<TrackerState>) => {
      state.totalSeconds = action.payload.totalSeconds || 0;
      state.logs = action.payload.logs || [];
      state.milestones = action.payload.milestones || [...initialState.milestones];
      state.streaks = action.payload.streaks || { currentStreak: 0, longestStreak: 0, lastLogDate: null };
      state.categories = action.payload.categories || [...INITIAL_CATEGORIES];
    },
  },
});

export const { addLog, deleteLog, addMilestone, addCategory, removeCategory, importState } = trackerSlice.actions;
export default trackerSlice.reducer;
