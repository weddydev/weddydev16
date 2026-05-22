import { motion, useScroll } from "framer-motion";

export function ScrollThread() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed left-0 right-0 top-0 z-[90] h-[3px] origin-left bg-gold-grad shadow-gold"
    />
  );
}
