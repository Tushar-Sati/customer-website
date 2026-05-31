"use client";

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Simple Slot implementation to remove the need for @radix-ui/react-slot
const Slot = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }>(
  ({ children, ...props }, ref) => {
    if (React.isValidElement(children)) {
      return React.cloneElement(children, {
        ...props,
        ...children.props,
        className: cn(props.className, children.props.className),
        // @ts-ignore
        ref: (node: any) => {
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as any).current = node;
          
          const childrenRef = (children as any).ref;
          if (typeof childrenRef === 'function') childrenRef(node);
          else if (childrenRef) childrenRef.current = node;
        }
      });
    }
    return null;
  }
)
Slot.displayName = "Slot"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-white hover:scale-[1.02] hover:shadow-md active:scale-[0.98]",
        destructive: "bg-danger text-white hover:bg-danger/90",
        outline: "border border-input bg-background hover:bg-surface hover:text-primary",
        secondary: "bg-surface text-secondary-foreground hover:bg-surface/80",
        ghost: "hover:bg-surface hover:text-primary",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-7 py-3 text-base font-semibold",
        sm: "h-9 px-3",
        lg: "h-14 px-8 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref as any}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
