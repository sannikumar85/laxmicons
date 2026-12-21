import { motion, useReducedMotion } from "motion/react";

function ScrollReveal({
  children,
  className = "",
  delay = 0,
  hoverLift = false,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={
        hoverLift && !reduceMotion ? { y: -5 } : undefined
      }
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
