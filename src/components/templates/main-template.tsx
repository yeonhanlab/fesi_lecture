import Header from "../organisms/header";

const MainTemplate = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Header />
            <main className="mx-auto max-w-5xl p-6">{children}</main>
        </div>
    );
};

export default MainTemplate;