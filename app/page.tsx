import BurnDownWidget from '@/components/dashboard/BurnDownWidget';
import ActivityHeatmap from '@/components/dashboard/ActivityHeatmap';
import QuickStats from '@/components/dashboard/QuickStats';
import MilestonePath from '@/components/dashboard/MilestonePath';
import GoalEstimator from '@/components/dashboard/GoalEstimator';
import TimerWidget from '@/components/TimerWidget';

export default function Home() {
  return (
    <div className="space-y-6">
      <TimerWidget />
      
      <BurnDownWidget />
      
      <QuickStats />
      
      <div className="grid grid-cols-2 gap-6">
        <GoalEstimator />
        <ActivityHeatmap />
      </div>

      <MilestonePath />
    </div>
  );
}
