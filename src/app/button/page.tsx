/*
  버튼 토큰: S03에서 만든 버튼 세 개의 색을 토큰으로 바꾸고, 두 개를 더하기
  | 이름        | 배경    | 글자    |
  | primary     | #0f172a | #ffffff |
  | secondary   | #f1f5f9 | #0f172a |
  | destructive | #ef4444 | #ffffff |

  - border: #e2e8f0 (Outline의 테두리)
  - muted: #f1f5f9 (Outline과 Ghost에 마우스를 올렸을 때 배경)
  - Default, Secondary, Destructive는 마우스를 올리면 조금 투명해짐
*/
export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <button
        type="button"
        className="rounded-md bg-blue-700 px-4 py-2 text-white"
      >
        Default
      </button>
      <button
        type="button"
        className="rounded-md bg-gray-100 px-4 py-2 text-gray-900"
      >
        Secondary
      </button>
      <button type="button" className="rounded-md px-4 py-2">
        Destructive
      </button>
      <button
        type="button"
        className="rounded-md border border-gray-300 px-4 py-2 text-gray-900"
      >
        Outline
      </button>
      <button type="button" className="rounded-md px-4 py-2">
        Ghost
      </button>
    </main>
  );
}
