import AiRecommendCard from '@/components/aiRecommendCard';
import MaintenanceItemsCard from '@/components/maintenanceItemsCard';
import MyBikeCard from '@/components/myBikeCard';
import RecentLogCard from '@/components/recentLogCard';

export default function Home() {
  return (
    <div className='flex flex-col gap-4'>
      <MyBikeCard></MyBikeCard>
      <RecentLogCard></RecentLogCard>
      <MaintenanceItemsCard></MaintenanceItemsCard>
      <AiRecommendCard></AiRecommendCard>
    </div>
  );
}
