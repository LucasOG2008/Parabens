import { twMerge } from "tailwind-merge";

/**
 * Junta classes do Tailwind resolvendo conflitos.
 * Ex.: cn("px-2", condicao && "px-4") -> "px-4"
 */
export function cn(...inputs: Array<string | false | null | undefined>) {
  return twMerge(inputs.filter(Boolean).join(" "));
}
