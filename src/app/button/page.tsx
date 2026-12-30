import clsx from "clsx";
import React from "react";

const buttonVariants = {
    primary: "bg-primary text-on-primary hover:opacity-90",
    secondary: "bg-secondary text-on-secondary hover:opacity-90",
    destructive: "bg-destructive text-on-destructive hover:opacity-90",
    outline: "border border-border text-gray-900 hover:bg-muted",
    ghost: "hover:bg-muted",
};

const buttonSizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
}

type ButtonProps = React.ComponentProps<"button"> & {
    variant?: keyof typeof buttonVariants;
    size?: keyof typeof buttonSizes;
};

const Button = ({
                    variant = "primary",
                    className = "",
                    size = "md",
                    disabled,
                    ...props
}: ButtonProps) => {
    return (
        <button
            type="button"
            className={clsx(
                "rounded-md",
                buttonSizes[size],
                buttonVariants[variant],
                disabled && "cursor-not-allowed opacity-40",
                className,
            )}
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