"use client";

import { useState } from "react";
import { Modal, ModalCloseButton, ModalContent, ModalFooter, ModalTitle} from "@/components/organisms/modal";
import Button from "@/components/button";

export default function ModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="flex h-screen items-center justify-center">
      <Button onClick={() => setOpen(true)}>이름 바꾸기</Button>
        <Modal open={open} onClose={() => setOpen(false)}>
            <ModalTitle>이름 바꾸기</ModalTitle>
            <ModalContent>
              <label className="mt-4 block text-sm">
               새 이름
                <input className="mt-1 w-full rounded-md border border-border px-3 py-2" />
              </label>
            </ModalContent>
           <ModalFooter>
               <ModalCloseButton>취소</ModalCloseButton>
               <Button onClick={() => setOpen(false)}>저장</Button>
           </ModalFooter>
        </Modal>
    </main>
  );
}
