import { Card } from "./card";

export default function CardPage() {
  return (
    <main className="flex h-screen items-center justify-center">
      <div className="w-96 space-y-6">
        <Card>
          <h2 className="font-bold">알림</h2>
          <p className="mt-1">새 댓글이 3개 있습니다.</p>
        </Card>
        <Card variant="outlined" padding="lg">
          <h2 className="font-bold">이번 달 사용량</h2>
          <p className="mt-1">저장 공간의 72%를 썼습니다.</p>
        </Card>
        <Card variant="elevated" className="bg-brand text-white">
          <h2 className="font-bold">프로 요금제</h2>
          <p className="mt-1">팀원을 10명까지 초대할 수 있습니다.</p>
        </Card>
      </div>
    </main>
  );
}
