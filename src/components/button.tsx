import React from "react";
import {cn} from "@/lib/cn";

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
            className={cn(
                "rounded-md",
                buttonSizes[size],
                buttonVariants[variant],
                size == "md" && variant == "destructive" ? "shadow-lg" : "",
                disabled && "cursor-not-allowed opacity-40",
                className,
            )}
            {...props}
        />
    );
};

export default Button;