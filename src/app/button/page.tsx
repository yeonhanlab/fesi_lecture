import React from "react";

type Button = {
    className: string;
    children: React.ReactNode;
}

const Button = ({ className, children }: Button) => {
    return (
        <button type={"button"} className={`rounded-md px-4 py-2 ${className}`}>
            {children}
        </button>
    );
};

export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
        <Button className={"bg-primary text-on-primary hover:opacity-90"}>
            Default
        </Button>

        <Button className={" bg-gray-100 ext-gray-900 hover:opacity-90"}>
            Secondary
        </Button>

        <Button className={"bg-destructive text-on-primary hover:opacity-90"}>
            Destructive
        </Button>

        <Button className={"border border-border text-gray-900 hover:bg-muted"}>
            Outline
        </Button>

        <Button className={"hover:bg-muted"}>
            Ghost
        </Button>
    </main>
  );
}
