import Button from "@/components/button";

/*
  상품 상세
  - 768px보다 좁을 때: 그림 아래에 글. 버튼은 화면 너비를 채움
  - 768px부터: 그림과 글을 나란히. 글자를 키우고, 버튼은 글자만큼만
*/
export default function ProductPage() {
  return (
    <main className="mx-auto max-w-4xl p-6">
        <div className={"md:flex md:items-start md:gap-8"}>
          <img
            src="/products/lamp.svg"
            alt="보라색 갓을 씌운 침실 조명"
            className="w-full rounded-xl md:w-1/2"
          />
          <div className={"md:w-1/2"}>
            <h1 className="mt-6 text-2xl font-bold md:text-4xl">침실 조명</h1>
            <p className="mt-2 text-sm text-gray-600 md:text-xl">
              잠들기 전에 켜 두기 좋은 은은한 조명입니다. 밝기를 세 단계로 조절할 수
              있습니다.
            </p>
            <p className="mt-4 text-xl font-bold md:text-2xl">48,000원</p>
            <Button className="mt-6 w-full md:w-auto">장바구니에 담기</Button>
          </div>
        </div>
    </main>
  );
}
