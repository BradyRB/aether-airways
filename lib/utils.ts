import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const siteUrl = "https://aether-airways.vercel.app";

export function absoluteUrl(path = "") {
  return `${siteUrl}${path}`;
}
