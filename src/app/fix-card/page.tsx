/* eslint-disable */
// 일부러 고장 내 둔 코드라 검사를 꺼 둠
import "./fix.css";

/*
  화면이 이상한 곳은 네 군데. 오류는 나오지 않음
  1. "인기" 배지에 청록색 배경이 없음 : 동적 클래스 생성이 되지 않기 때문
  2. 카드 안쪽 여백을 p-6으로 줄였는데 그대로임 : 레이어 외부에 선언된 .notice-card의 우선순위가 높아서
  3. 카드에 파란 테두리를 넣었는데 안 보임 : 디자인 토큰이 없고, border width가 없음
  4. 버튼에 마우스를 올려도 진해지지 않음
*/

const colors = { teal: "bg-teal-600" };

function Badge({ color, children }: { color: keyof typeof colors; children: string }) {
  return (
    <span className={`rounded-full ${colors[color]} px-3 py-1 text-white`}>
      {children}
    </span>
  );
}

export default function FixPage() {
  return (
    <main className="flex h-screen items-center justify-center bg-gray-100">
      <article className="notice-card border-brand border-2 p-6">
        <Badge color="teal">인기</Badge>
        <h2 className="mt-4 text-lg font-semibold">프로 요금제</h2>
        <p className="mt-2 text-price font-bold text-brand">월 12,000원</p>
        <button
          type="button"
          className="mt-6 w-full rounded-lg bg-brand py-3 text-white hover:bg-blue-900"
        >
          시작하기
        </button>
      </article>
    </main>
  );
}
