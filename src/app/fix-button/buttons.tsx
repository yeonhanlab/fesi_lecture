import { clsx } from "clsx";
import Button from "@/components/button";
import { cn } from "@/lib/cn";

type Props = React.ComponentProps<"button">;

export function SaveButton({ className, children }: Props) {
  return <Button className={className}>{children}</Button>;
}

export function SendButton({ className, ...props }: Props) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-md bg-primary px-4 py-2 text-on-primary",
        className,
      )}
      {...props}
    />
  );
}

export function ShareButton({ className, ...props }: Props) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-md bg-primary px-4 py-2 text-on-primary",
          className,
      )}
      {...props}
    />
  );
}
