# 10,000-Hour Tracker

A modern web application to track your journey toward mastery by logging and visualizing your 10,000 hours of practice.

## Features

- **Active Timer Widget**: Start, pause, and stop time tracking sessions
- **Manual Time Entry**: Add past sessions manually
- **Dashboard Overview**: 
  - Progress toward 10,000 hours with visual burn-down chart
  - 30-day activity heatmap on main screen
  - Quick stats (daily, weekly, monthly hours)
  - **10-Level Mastery Path**: Visual progression through all 10 levels
  - **Goal Estimator**: Estimated completion date based on your recent activity
- **Analytics**: 
  - Weekly bar chart showing daily hours
  - Category breakdown with pie chart
- **Activity Logs**: View and manage all logged sessions
- **Custom Milestones**: Add your own milestones beyond the defaults
- **Streak Tracking**: Track current and longest streaks
- **Persistent Storage**: All data saved to localStorage

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Redux Toolkit** (State Management)
- **Redux Persist** (localStorage persistence)
- **Recharts** (Data visualization)
- **Lucide React** (Icons)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 10-Level Mastery System

The app now features a comprehensive 10-level progression system:

- **Level 1: Novice** - 100 hours
- **Level 2: Beginner** - 500 hours
- **Level 3: Learner** - 1,000 hours
- **Level 4: Practitioner** - 2,000 hours
- **Level 5: Intermediate** - 3,000 hours
- **Level 6: Skilled** - 4,500 hours
- **Level 7: Advanced** - 6,000 hours
- **Level 8: Proficient** - 7,500 hours
- **Level 9: Expert** - 9,000 hours
- **Level 10: Master** - 10,000 hours

## Usage

1. **Start Tracking**: Use the floating timer widget in the bottom-right corner
2. **Select Category**: Choose from Coding, Reading, Practice, or Other
3. **Add Description**: Optionally describe what you're working on
4. **Manual Entry**: Click the + icon to add past sessions
5. **View Progress**: Check your dashboard for:
   - Overall progress to 10,000 hours
   - Your position on the 10-level mastery path
   - Estimated completion date based on your recent activity
   - 30-day activity heatmap
6. **Track Analytics**: View detailed charts and category breakdowns
7. **Manage Logs**: View and delete entries in the Logs page
8. **Custom Milestones**: Add personal goals in Settings

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with sidebar and header
│   ├── page.tsx            # Dashboard page
│   ├── analytics/          # Analytics page
│   ├── logs/               # Activity logs page
│   └── settings/           # Settings page
├── components/
│   ├── Providers.tsx       # Redux provider wrapper
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── Header.tsx          # Top header with streak/level
│   ├── TimerWidget.tsx     # Floating timer component
│   ├── dashboard/          # Dashboard widgets
│   └── analytics/          # Analytics charts
└── lib/
    └── store/
        ├── store.ts        # Redux store configuration
        ├── trackerSlice.ts # Tracker state management
        ├── timerSlice.ts   # Timer state management
        └── hooks.ts        # Typed Redux hooks
```

## State Management

The app uses Redux Toolkit with two main slices:

### trackerSlice
- `totalSeconds`: Total time logged
- `logs`: Array of all time entries
- `milestones`: Predefined and custom milestones
- `streaks`: Current and longest streaks

### timerSlice
- `isRunning`: Timer running state
- `activeSessionSeconds`: Current session duration
- `startTime`: Session start timestamp
- `category`: Current session category
- `description`: Current session description

## Build for Production

```bash
npm run build
npm start
```

## License

MIT
