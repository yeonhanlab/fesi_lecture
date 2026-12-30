import { cn } from "@/lib/cn";
import { cva, type VariantProps } from "class-variance-authority";

const CardVariants = cva("rounded-xl bg-white", {
    variants: {
        variant: {
            default: "border border-border",
            outlined: "border-2 border-primary",
            elevated: "shadow-lg",
        },
        padding: { sm: "p-3", md: "p-5", lg: "p-8" },
    },
    defaultVariants: {
        variant: "default",
        padding: "md",
    },
});

type CardProps = React.ComponentProps<"div"> &
    VariantProps<typeof CardVariants>;

export function Card({ variant, padding, className, ...props }: CardProps) {
    return (
        <div
            className={cn(CardVariants({ variant, padding }), className)}
            {...props}
        />
    );
}