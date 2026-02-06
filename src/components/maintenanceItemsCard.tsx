import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MaintenanceItemsCard() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>
            관리 중인 항목
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className='h-40'>사용자가 정비 데이터 입력한(관리중인) 항목</div>
        </CardContent>
      </Card>
    </div>
  );
}
