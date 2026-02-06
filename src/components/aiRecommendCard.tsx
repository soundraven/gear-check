import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AiRecommendCard() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>
            AI의 정비 추천
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className='h-40'>더 보기...</div>
        </CardContent>
      </Card>
    </div>
  );
}
