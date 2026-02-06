import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function RecentLogCard() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>
            최근 기록
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className='h-40'>최근 정비한 목록이 나올 자리</div>
        </CardContent>
      </Card>
    </div>
  );
}
