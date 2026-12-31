const box =
  "flex size-28 items-center justify-center rounded-xl bg-brand text-white";

export default function TransformPage() {
  return (
    <main className="space-y-16 p-16">
      <div className="flex gap-16">
        <div className={box}>옮기기</div>
        <div className={box}>키우기</div>
        <div className={box}>돌리기</div>
        <div className={box}>기울이기</div>
      </div>
      <div className="flex">
        <div className="h-20 w-40 bg-amber-400">width</div>
        <div className="h-20 w-40 bg-gray-200">옆 상자</div>
      </div>
      <div className="flex">
        <div className="h-20 w-40 bg-brand text-white">scale</div>
        <div className="h-20 w-40 bg-gray-200">옆 상자</div>
      </div>
    </main>
  );
}
