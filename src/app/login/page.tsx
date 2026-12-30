import Button from "@/components/button";
import { Input } from "@/components/input";

export default function LoginPage() {
  return (
    <main className="flex h-screen items-center justify-center">
      <form className="w-full max-w-sm">
        <div className="mb-5">
          <label htmlFor="email" className="text-sm font-medium text-gray-900">
            이메일
          </label>
          <Input
            type="email"
            id="email"
            placeholder="abc@example.com"
            required
            className="mt-2"
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="password"
            className="text-sm font-medium text-gray-900"
          >
            비밀번호
          </label>
          <Input
            type="password"
            id="password"
            defaultValue="1234"
            required
            className="mt-2 border-destructive"
          />
          <p className="mt-2 text-sm text-destructive">
            비밀번호를 8자 이상 입력해 주세요.
          </p>
        </div>
        <div className="mb-5 flex items-center gap-2">
          <input type="checkbox" id="remember" className="size-4" />
          <label
            htmlFor="remember"
            className="text-sm font-medium text-gray-900"
          >
            로그인 상태 유지
          </label>
        </div>
        <Button type="submit" className="w-full">
          로그인
        </Button>
      </form>
    </main>
  );
}
