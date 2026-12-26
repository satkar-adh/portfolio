import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Path to a file in public/, correct when the site is served from a subfolder. */
export const file = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path
