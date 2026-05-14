import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href: string;
}

type Props = ButtonProps | LinkProps;

const styles = (
  variant: NonNullable<ButtonProps["variant"]>,
  size: NonNullable<ButtonProps["size"]>
) =>
  cn(
    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    {
      "bg-neutral-900 text-white hover:bg-neutral-800": variant === "primary",
      "border border-neutral-300 bg-transparent text-neutral-900 hover:bg-neutral-100":
        variant === "outline",
      "bg-transparent text-neutral-600 hover:text-neutral-900":
        variant === "ghost",
    },
    {
      "px-4 py-2 text-sm": size === "sm",
      "px-6 py-3 text-base": size === "md",
      "px-8 py-4 text-lg": size === "lg",
    }
  );

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(styles(variant, size), className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

function LinkButton({
  className,
  variant = "primary",
  size = "md",
  ...props
}: LinkProps) {
  return (
    <Link className={cn(styles(variant, size), className)} {...props} />
  );
}

LinkButton.displayName = "LinkButton";

export { Button, LinkButton };
export type { ButtonProps, LinkProps };
