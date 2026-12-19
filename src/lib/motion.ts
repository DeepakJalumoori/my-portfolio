export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const SPRING_CRISP = {
  type: "spring" as const,
  stiffness: 300,
  damping: 32,
  mass: 0.9,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};

export const TRANSITION_FAST = {
  duration: 0.18,
  ease: EASE_OUT,
};

export const TRANSITION_PANEL = {
  duration: 0.24,
  ease: EASE_OUT,
};

