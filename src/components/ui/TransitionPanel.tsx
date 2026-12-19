import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { TRANSITION_PANEL } from "@/lib/motion";

interface TransitionPanelProps {
  activeKey: string;
  children: ReactNode;
}

export function TransitionPanel({ activeKey, children }: TransitionPanelProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeKey}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={TRANSITION_PANEL}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

