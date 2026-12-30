import Button from "@/components/button";
import CVAButton from "@/components/cva-button";

export default function ButtonPage() {
    return (
        <main className="flex h-screen items-center justify-center gap-3 ">
            <CVAButton>cva</CVAButton>
            <Button type="button">Default</Button>
            <Button type="button" variant="secondary">
                Secondary
            </Button>
            <Button type="button" variant="destructive">
                Destructive
            </Button>
            <Button type="button" variant="outline">
                Outline
            </Button>
            <Button type="button" variant="ghost">
                Ghost
            </Button>
        </main>
    );
}