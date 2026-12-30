// S02 코드 3의 배지에 종류를 더하고, 색을 S05의 토큰으로 바꿔 둠
const badgeVariant = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  outline: "border border-border",
};

type BadgeProps = React.ComponentProps<"span"> & {
  variant?: keyof typeof badgeVariant;
};

export function Badge({ variant = "primary", children }: BadgeProps) {
  return (
    <span className={`${badgeVariant[variant]} px-3 py-1`}>{children}</span>
  );
}
