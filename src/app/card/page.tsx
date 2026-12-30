export default function CardPage() {
  return (
    <main className="p-6">
      <article className="mx-auto flex max-w-sm flex-col overflow-hidden rounded-xl border border-border">
        <img
          src="/s03-card.svg"
          alt="책상 위에 노트북, 컵, 화분이 놓인 그림"
          className="h-48 w-full object-cover"
        />
        <div className="p-6">
          <h2 className="text-xl font-bold">오늘의 기술 소식</h2>
          <p className="mt-2 text-sm">
            새로 나온 도구를 어떻게 고르고 익힐까요? 직접 써 본 개발자들의
            이야기를 모았습니다.
          </p>
        </div>
      </article>
    </main>
  );
}
