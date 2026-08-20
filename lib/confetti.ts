
export type ConfettiDetail = { x?: number; y?: number; amount?: number };

export function fireConfetti(x?: number, y?: number, amount = 90) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ConfettiDetail>("sweet17:confetti", {
      detail: { x, y, amount },
    })
  );
}
