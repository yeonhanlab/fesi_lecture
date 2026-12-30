import { SaveButton, SendButton, ShareButton } from "./buttons";

export default function FixPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <SaveButton className="bg-brand">저장</SaveButton>
      <SendButton className="bg-brand">보내기</SendButton>
      <ShareButton className="bg-brand">공유</ShareButton>
    </main>
  );
}
