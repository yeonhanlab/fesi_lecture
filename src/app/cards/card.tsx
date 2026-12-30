import { clsx } from "clsx";

type CardProps = React.ComponentProps<"div"> & {
  variant?: "default" | "outlined" | "elevated";
  padding?: "sm" | "md" | "lg";
};

export function Card({
  variant = "default",
  padding = "md",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-xl bg-white",
        {
          "border border-border": variant === "default",
          "border-2 border-primary": variant === "outlined",
          "shadow-lg": variant === "elevated",
        },
        {
          "p-3": padding === "sm",
          "p-5": padding === "md",
          "p-8": padding === "lg",
        },
        className,
      )}
      {...props}
    />
  );
}
