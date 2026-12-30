// S02 코드 3의 배지에 종류를 더하고, 색을 S05의 토큰으로 바꿔 둠

import {cva, VariantProps} from "class-variance-authority";
import {cn} from "@/lib/cn";

const badgeVariants = cva(
    "rounded-full px-3 py-1 text-xs font-medium", {
      variants: {
        variant: {
          primary: "bg-primary text-on-primary",
          secondary: "bg-secondary text-on-secondary",
          destructive: "bg-destructive text-on-primary",
          outline: "border border-border",
        },
      },
      defaultVariants: {
        variant: "primary",
      }
    }
);

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;


export function Badge({ variant, className, ...props}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
