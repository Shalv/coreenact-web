import React from "react";
import { useTheme } from "../../context/ThemeContext";

/**
 * PremiumBackdrop
 * Clean, calm architectural canvas surface without floating particles, glowing
 * aurora blobs, or coordinate grids.
 */
export const PremiumBackdrop: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 ${
        isDark ? "bg-[#03131c]" : "bg-[#ffffff]"
      }`}
    />
  );
};

export default PremiumBackdrop;
