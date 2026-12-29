/*
 * From Uiverse.io by adamgiebl - https://uiverse.io/adamgiebl/giant-donkey-36
 * MIT License, Copyright (c) adamgiebl (Adam Giebl)
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Relevo do botão. A cor da sombra vem de --button-shadow: clara sobre preto, preta sobre o azul.
const relevo =
  "rounded-[0.4em] border-3 font-black shadow-[0.1em_0.1em_0_var(--button-shadow)] hover:translate-x-[-0.05em] hover:translate-y-[-0.05em] hover:shadow-[0.15em_0.15em_0_var(--button-shadow)] active:translate-x-[0.05em] active:translate-y-[0.05em] active:shadow-[0.05em_0.05em_0_var(--button-shadow)]"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-[0.5em] text-center leading-[1.2] no-underline outline-offset-4 select-none focus-visible:outline-3 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.2em]",
  {
    variants: {
      variant: {
        default: `${relevo} border-black bg-primary text-primary-foreground`,
        outline: `${relevo} border-input bg-card text-foreground`,
        ghost: "rounded-lg font-medium hover:bg-muted hover:text-foreground",
      },
      size: {
        default: "px-[1.3em] py-[0.6em] text-[18px]",
        sm: "px-[1.3em] py-[0.6em] text-[16px]",
        icon: "size-11 text-[18px]",
        "icon-sm": "size-9 text-[16px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
