import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function triggerHaptic(type: "check" | "uncheck" | "tap" = "check") {
  if (typeof window === "undefined" || !("vibrate" in navigator)) return;
  try {
    if (type === "check") {
      // Feedback tátil duplo agradável e nítido ao completar uma tarefa
      navigator.vibrate([20, 30, 35]);
    } else if (type === "uncheck") {
      // Toque suave ao desmarcar
      navigator.vibrate(15);
    } else {
      // Toque leve para botões
      navigator.vibrate(10);
    }
  } catch {}
}
