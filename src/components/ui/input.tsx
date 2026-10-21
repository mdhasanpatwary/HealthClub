"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { Eye, EyeOff } from "lucide-react"

import { cn } from "@/lib/utils"

export interface InputProps extends React.ComponentProps<"input"> {
  showPasswordToggle?: boolean
}

function Input({ className, type, showPasswordToggle = true, disabled, ...props }: InputProps) {
  const [showPassword, setShowPassword] = React.useState(false)
  const isPassword = type === "password"

  const baseInputClasses =
    "h-10 w-full min-w-0 rounded-xl border border-border/80 bg-background px-3.5 py-2 text-base md:text-sm text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground/70 hover:border-foreground/30 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted/50 disabled:text-muted-foreground disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/15 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 dark:focus-visible:border-primary dark:focus-visible:ring-primary/25 dark:disabled:bg-slate-900/90 dark:aria-invalid:border-destructive/60 dark:aria-invalid:ring-destructive/30"

  if (isPassword && showPasswordToggle) {
    return (
      <div className="relative w-full">
        <InputPrimitive
          type={showPassword ? "text" : "password"}
          data-slot="input"
          disabled={disabled}
          className={cn(
            baseInputClasses,
            "pr-11",
            className
          )}
          {...props}
        />
        <button
          type="button"
          disabled={disabled}
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground/70 hover:text-foreground hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-lg transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50 select-none"
          aria-label={showPassword ? "Hide password" : "Show password"}
          tabIndex={0}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
        </button>
      </div>
    )
  }

  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      disabled={disabled}
      className={cn(baseInputClasses, className)}
      {...props}
    />
  )
}

function PasswordInput(props: Omit<InputProps, "type">) {
  return <Input type="password" {...props} />
}

export { Input, PasswordInput }

