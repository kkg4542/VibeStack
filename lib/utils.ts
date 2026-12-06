import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * tailwind-merge only knows Tailwind's default font sizes, so it would read
 * the project's type-scale steps (app/globals.css `--text-*`) as text
 * colours and drop `text-body` from `cn("text-body", "text-foreground")`.
 * Registering them keeps size and colour in separate groups.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["caption", "small", "body", "lead", "title", "heading"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
