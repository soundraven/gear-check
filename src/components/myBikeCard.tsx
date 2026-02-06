import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MyBikeCard() {
  const myBike = {
    brand: 'Honda',
    model: 'CB300R',
    totalDistance: 12345,
  };

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>
            {myBike.brand}, {myBike.model}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className='h-40'>총 주행거리: {myBike.totalDistance}km</div>
        </CardContent>
      </Card>
    </div>
  );
}
