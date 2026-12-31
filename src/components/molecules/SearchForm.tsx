import Button from "@/components/atoms/Button";

const SearchForm = () => {
    return (
        <form className="flex gap-2">
            <input
                aria-label="검색어"
                placeholder="검색어를 입력하세요"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900"
            />
            <Button type="submit" className={"bg-primary text-white hover:opacity-90"}>검색</Button>
        </form>
    )
}

export default SearchForm;