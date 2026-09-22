import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** House style: never print an em dash. Periods carry the turn. */
export function stripEmDash(text: string) {
  return text
    .replace(/(\S)\s*\u2014\s*(\S)/g, "$1. $2")
    .replace(/\s*\u2014\s*/g, ". ")
    .replace(/\u2014/g, "")
    .replace(/\.\s+\./g, ".")
    .replace(/^\.\s+/, "")
    .trim();
}
