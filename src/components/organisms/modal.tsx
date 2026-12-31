"use client";

import { createContext, useContext, useLayoutEffect, useRef } from "react";
import Button from "../button";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

const ModalContext = createContext<(() => void) | null>(null);

export function ModalTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold">{children}</h2>;
}

export function ModalContent({ children }: { children: React.ReactNode }) {
  return <div className="mt-4 block">{children}</div>;
}

export function ModalFooter({ children }: { children: React.ReactNode }) {
  return <div className="mt-6 flex justify-end gap-2">{children}</div>;
}

export function ModalCloseButton({ children }: { children: React.ReactNode }) {
  const onClose = useContext(ModalContext);

  if (!onClose) throw new Error("모달 컴포넌트 안에서 사용해야 합니다.");

  return (
      <Button variant="outline" onClick={onClose}>
        {children}
      </Button>
  );
}

export function Modal({ open, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const dialogEl = ref.current;
    // dialog 태그를 여는 브라우저 함수. open state로 열게되면 배경이나 포커스 처리가 되지 않습니다.
    dialogEl?.showModal();
    return () => dialogEl?.close();
  }, [open]);

  return (
      <ModalContext value={onClose}>
        <dialog
            ref={ref}
            // Esc 입력 시 cancel 이벤트가 발생함
            // 브라우저가 dialog를 직접 닫는 기본 동작을 막고,
            // onClose로 상태를 바꿔서 닫음
            onCancel={(e) => {
              e.preventDefault();
              onClose();
            }}
            className="m-auto w-96 rounded-xl bg-white p-6 backdrop:bg-black/50"
        >
          {children}
        </dialog>
      </ModalContext>
  );
}