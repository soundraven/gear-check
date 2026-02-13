import AiRecommendCard from "@/components/AiRecommendCard";
import MaintenanceItemsCard from "@/components/MaintenanceItemsCard";
import MyBikeCard from "@/components/MyBikeCard";
import RecentLogCard from "@/components/RecentLogCard";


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
