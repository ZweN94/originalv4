import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ParallaxBlobProps {
  className?: string;
  speed?: number; // Positive = moves up on scroll, negative = moves down
  children?: React.ReactNode;
}

const ParallaxBlob = ({ className = "", speed = 50, children }: ParallaxBlobProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ParallaxBlob;
