import { motion, useReducedMotion, Variants } from "framer-motion";
import { ReactNode } from "react";

type AnimationVariant = "fade" | "slide" | "scale" | "blur" | "spring";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  variant?: AnimationVariant;
  duration?: number;
  once?: boolean;
  amount?: number;
}

const getVariants = (
  direction: "up" | "down" | "left" | "right",
  variant: AnimationVariant
): Variants => {
  const directionOffset = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { x: 60, y: 0 },
    right: { x: -60, y: 0 },
  };

  const baseHidden = {
    opacity: 0,
    ...directionOffset[direction],
  };

  const baseVisible = {
    opacity: 1,
    x: 0,
    y: 0,
  };

  switch (variant) {
    case "blur":
      return {
        hidden: {
          ...baseHidden,
          filter: "blur(10px)",
        },
        visible: {
          ...baseVisible,
          filter: "blur(0px)",
        },
      };
    case "scale":
      return {
        hidden: {
          ...baseHidden,
          scale: 0.9,
        },
        visible: {
          ...baseVisible,
          scale: 1,
        },
      };
    case "spring":
      return {
        hidden: {
          ...baseHidden,
          scale: 0.95,
        },
        visible: {
          ...baseVisible,
          scale: 1,
        },
      };
    case "slide":
      return {
        hidden: {
          opacity: 0,
          ...directionOffset[direction],
        },
        visible: baseVisible,
      };
    case "fade":
    default:
      return {
        hidden: {
          opacity: 0,
          y: direction === "up" ? 30 : direction === "down" ? -30 : 0,
          x: direction === "left" ? 30 : direction === "right" ? -30 : 0,
        },
        visible: baseVisible,
      };
  }
};

const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  variant = "fade",
  duration = 0.7,
  once = true,
  amount = 0.2,
}: ScrollRevealProps) => {
  const prefersReducedMotion = useReducedMotion();
  const variants = getVariants(direction, variant);

  // If user prefers reduced motion, show content immediately
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const transition =
    variant === "spring"
      ? {
          type: "spring" as const,
          stiffness: 100,
          damping: 15,
          delay,
        }
      : {
          duration,
          delay,
          ease: [0.25, 0.1, 0.25, 1] as const, // Smooth cubic-bezier
        };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-50px", amount }}
      variants={variants}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
