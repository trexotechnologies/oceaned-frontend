import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:text-gray-700 disabled:border-gray-700 disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-deep",
        "secondary-green":
          "bg-secondary-green text-primary-foreground hover:bg-secondary-green/80",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input hover:bg-fade-primary hover:text-primary-deep border-primary bg-white text-primary",
        "outline-dark":
          "border border-[#D1D1D1] hover:bg-[#D1D1D145] bg-[#F9F9F9] text-[#000]",
        "outline-green":
          "border-secondary-green bg-white text-secondary-green border hover:bg-secondary-green/10",
        secondary:
          "bg-white border border-primary text-primary hover:bg-secondary/80",
        ghost: "hover:bg-fade-primary text-primary hover:text-primary-deep",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, loading = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const showLoader = loading && !asChild;
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          showLoader && "pointer-events-none opacity-[.8]"
        )}
        ref={ref}
        {...props}
      >
        <React.Fragment>
          {showLoader ? (
            <Loader2 className="mr-2 animate-spin" /> // Add the loader icon
          ) : null}
          {props.children}
        </React.Fragment>
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
