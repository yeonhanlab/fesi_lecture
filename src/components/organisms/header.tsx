import SearchForm from "@/components/molecules/SearchForm";
import Button from "@/components/atoms/Button";

const Header = () => {
    return (
        <header className="flex items-center justify-between border-b border-border p-4">
            <SearchForm />
            <div className="flex gap-2">
                <Button
                    type="button"
                    className="border border-border hover:bg-muted"
                >
                    로그인
                </Button>
                <Button
                    type="button"
                    className="bg-primary text-white hover:opacity-90"
                >
                    회원가입
                </Button>
            </div>
        </header>
    );
};

export default Header;