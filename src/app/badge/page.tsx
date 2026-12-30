import { Badge } from "./badge";

export default function BadgePage() {
  return (
    <main className="flex h-screen items-center justify-center">
      <ul className="w-96 divide-y divide-border">
        <li className="flex items-center justify-between py-3">
          React 스터디 <Badge>모집 중</Badge>
        </li>
        <li className="flex items-center justify-between py-3">
          CSS 스터디 <Badge variant="destructive">마감 임박</Badge>
        </li>
        <li className="flex items-center justify-between py-3">
          테스트 스터디 <Badge variant="secondary">모집 예정</Badge>
        </li>
        <li className="flex items-center justify-between py-3">
          배포 스터디 <Badge variant="outline">마감</Badge>
        </li>
        <li className="flex items-center justify-between py-3">
          디자인 스터디 <Badge className="bg-brand">추천</Badge>
        </li>
      </ul>
    </main>
  );
}
