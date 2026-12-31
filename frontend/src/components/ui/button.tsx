import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-[background-color,border-color,color,fill,stroke,transform] duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none active:scale-[0.98] disabled:active:scale-100 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-qtrust-600 text-white hover:bg-qtrust-700",
        secondary: "bg-neutral-surface text-foreground hover:bg-border",
        outline:
          "border border-border bg-white text-muted-foreground shadow-[var(--shadow-control-light)] hover:border-qtrust-500 hover:text-qtrust-700",
        ghost: "text-muted-foreground hover:bg-neutral-surface",
        destructive: "bg-destructive text-white hover:bg-danger-deep",
        quantum:
          "bg-quantum-soft text-night font-semibold shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-canvas-raised)_32%,transparent)] hover:bg-quantum focus-visible:ring-quantum-soft focus-visible:ring-offset-night",
        "night-outline":
          "border border-night-edge-strong bg-night-raised text-night-ink hover:border-quantum/50 hover:bg-night-primary-surface focus-visible:ring-quantum-soft focus-visible:ring-offset-night",
        subtle:
          "border border-qtrust-300/60 bg-qtrust-50 text-qtrust-800 hover:border-qtrust-600/50 hover:bg-qtrust-100/70",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        default: "h-9 px-4 text-sm",
        lg: "h-10 px-6 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
