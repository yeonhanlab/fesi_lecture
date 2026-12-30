import React from "react";

const buttonVariants = {
    primary: "bg-primary text-on-primary hover:opacity-90",
    secondary: "bg-secondary text-on-secondary hover:opacity-90",
    destructive: "bg-destructive text-on-destructive hover:opacity-90",
    outline: "border border-border text-gray-900 hover:bg-muted",
    ghost: "hover:bg-muted",
};

type ButtonProps = React.ComponentProps<"button"> & {
    variant?: keyof typeof buttonVariants;
};

const Button = ({ variant = "primary", className = "", disabled, ...props }: ButtonProps) => {
    return (
        <button
            type="button"
            className={`rounded-md px-4 py-2 ${ disabled ? "opacity-40" : "" } ${buttonVariants[variant]} ${className}`}
            {...props}
        />
    );
};

export default function ButtonPage() {
    return (
        <main className="flex h-screen items-center justify-center gap-3">
            <Button disabled>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
        </main>
    );
}