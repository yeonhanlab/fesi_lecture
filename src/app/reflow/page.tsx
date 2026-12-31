"use client";

import { useRef, useState } from "react";
import Button from "@/components/button";

const numbers = Array.from({ length: 1000 }, (_, index) => index + 1);

// 하나 재고 하나 바꾸기를 되풀이
function mixed(items: HTMLElement[]) {
  items.forEach( (item) => {
      const width = item.offsetWidth;
      item.style.width = `${width - 10}px`;
  })
}

// 모두 잰 다음에 모두 바꾸기
function separated(items: HTMLElement[]) {
  const widths = items.map((item) => item.offsetWidth);
  items.forEach((item, idx) => {
      item.style.width = `${widths[idx] - 10}px`;
  })
}

export default function ReflowPage() {
  const listRef = useRef<HTMLUListElement>(null);
  const [time, setTime] = useState(0);

  // 걸린 시간 재기
  function measure(work: (items: HTMLElement[]) => void) {
    const list = listRef.current;
    if (!list) return;

    const start = performance.now();
    work([...list.querySelectorAll("li")]);
    // 마지막 레이아웃까지 시간에 넣기
    void list.offsetHeight;
    setTime(performance.now() - start);
  }

  return (
    <main className="space-y-6 p-10">
      <div className="flex gap-3">
        <Button onClick={() => measure(mixed)}>mixed</Button>
        <Button onClick={() => measure(separated)}>seperated</Button>
      </div>
      <p className="text-2xl font-bold">
        {time.toFixed(1)}밀리초, 화면 {(time / 16.7).toFixed(1)}장을 그릴 시간
      </p>
      <ul ref={listRef} className="space-y-1">
        {numbers.map((number) => (
          <li key={number} className="w-160 bg-muted px-4 py-1">
            {number}번 막대
          </li>
        ))}
      </ul>
    </main>
  );
}
