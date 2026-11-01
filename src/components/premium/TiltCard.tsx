import React, { useRef } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "motion/react";
import { SPRING, useMotionReduced } from "../../lib/motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum rotation in degrees. Kept small: this should read as weight, not as a toy. */
  strength?: number;
  /** Pixels the card rises toward the visitor while hovered. */
  lift?: number;
  onClick?: () => void;
  role?: React.AriaRole;
  tabIndex?: number;
  ariaLabel?: string;
}

/**
 * TiltCard
 * ---------------------------------------------------------------------------
 * Pointer-driven 3D tilt. The springs smooth both axes so quick mouse movement
 * reads as inertia instead of snapping, and the same handler publishes --px /
 * --py for the .px-spot glow defined in src/index.css. One mechanism, no
 * duplicated gradient here.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = "",
  strength = 6,
  lift = 6,
  onClick,
  role,
  tabIndex,
  ariaLabel,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduced = useMotionReduced();

  const ratioX = useMotionValue(0.5);
  const ratioY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(ratioY, [0, 1], [strength, -strength]), SPRING.soft);
  const rotateY = useSpring(useTransform(ratioX, [0, 1], [-strength, strength]), SPRING.soft);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const host = hostRef.current;
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const nextX = (event.clientX - rect.left) / rect.width;
    const nextY = (event.clientY - rect.top) / rect.height;
    host.style.setProperty("--px", `${event.clientX - rect.left}px`);
    host.style.setProperty("--py", `${event.clientY - rect.top}px`);
    if (reduced) return;
    ratioX.set(nextX);
    ratioY.set(nextY);
  };

  const handleLeave = () => {
    ratioX.set(0.5);
    ratioY.set(0.5);
  };

  return (
    <motion.div
      ref={hostRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={reduced ? undefined : { y: -lift }}
      transition={SPRING.soft}
      className={`px-spot group relative will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default TiltCard;
