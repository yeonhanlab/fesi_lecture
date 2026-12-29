const stats = [
  { label: "방문자", value: "12,480" },
  { label: "가입자", value: "1,024" },
  { label: "문의", value: "36" },
];

/*
  브랜드 색
  - 주요 색 1: #0052cc (서비스 이름, 회원가입 버튼 배경)
  - 주요 색 2: #6554c0 (제목 글자)
  - 보조 색: #36b37e (카드 위쪽 테두리)
  - 강조 색: #ff5630 (무료로 시작하기 버튼 배경)
*/
export default function BrandPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-4">
        <h1 className="text-2xl font-bold">Flow</h1>
        <div className="flex gap-2">
          <button type="button" className="rounded-md bg-gray-200 px-4 py-2">
            로그인
          </button>
          <button type="button" className="rounded-md px-4 py-2">
            회원가입
          </button>
        </div>
      </header>

      <main className="p-8">
        <h2 className="text-2xl font-bold">대시보드 개요</h2>
        <ul className="mt-4 grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <li key={stat.label} className="border-t-4 bg-white p-6 shadow-sm">
              <p className="text-gray-600">{stat.label}</p>
              <p className="mt-1 text-3xl font-bold">{stat.value}</p>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-8 rounded-md px-6 py-3 text-xl font-bold"
        >
          무료로 시작하기
        </button>
      </main>
    </div>
  );
}
