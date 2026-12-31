import { cn } from "@/lib/cn";
import React from "react";

type ButtonProps = React.ComponentProps<"button">;

const Button = ({ children, className, ...props }: ButtonProps) => {
    return (
        <button
            className={cn(
                "shrink-0 rounded-md px-4 py-2 hover:opacity-90",
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;