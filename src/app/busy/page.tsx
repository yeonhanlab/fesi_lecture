"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/button";
import "./busy.css";

function TimerBox() {
  const [x, setX] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setX((prev) => (prev + 4) % 400), 16);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="size-16 rounded-xl bg-red-400" style={{ marginLeft: x }} />
  );
}


function RafBox() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
      let id = requestAnimationFrame(move);

      function move(now: number) {
        const x = ( now * 0.25 ) % 400;
        if (ref.current) ref.current.style.transform = `translateX(${x}px)`;
        // 중간의 인자를 받아서 계산을 할 수가 있음
        id = requestAnimationFrame(move);
    }

    return () => cancelAnimationFrame(id);
}, []);


  // 여기에 requestAnimationFrame으로 움직이는 코드 작성

  return <div ref={ref} className="size-16 rounded-xl bg-green-500" />;
}

// 3초 동안 다른 일을 못 하게 붙잡아 둠
function keepBusy() {
  const end = performance.now() + 3000;
  while (performance.now() < end);
}

export default function BusyPage() {
  return (
    <main className="space-y-8 p-10">
      <Button onClick={keepBusy}>3초 동안 바쁘게 하기</Button>
      <div>
        <p className="mb-2">1. 타이머</p>
        <TimerBox />
      </div>
      <div>
        <p className="mb-2">2. CSS로 left 바꾸기</p>
        <div className="by-left size-16 rounded-xl bg-amber-400" />
      </div>
      <div>
        <p className="mb-2">3. CSS로 transform 바꾸기</p>
        <div className="by-transform size-16 rounded-xl bg-brand" />
      </div>
      <div>
        <p className="mb-2">4. requestAnimationFrame으로 transform 바꾸기</p>
        <RafBox />
      </div>
    </main>
  );
}
