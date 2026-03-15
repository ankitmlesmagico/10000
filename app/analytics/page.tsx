import WeeklyChart from '@/components/analytics/WeeklyChart';
import CategoryChart from '@/components/analytics/CategoryChart';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Analytics</h1>
      
      <WeeklyChart />
      
      <CategoryChart />
    </div>
  );
}
