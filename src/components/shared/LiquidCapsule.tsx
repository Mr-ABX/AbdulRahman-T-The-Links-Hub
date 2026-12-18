import React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export const LiquidCapsule = ({
  color1,
  color2,
  className,
  showOnMobile = false,
  animated = true,
}: {
  color1: string;
  color2: string;
  className?: string;
  showOnMobile?: boolean;
  animated?: boolean;
}) => {
  return (
    <div
      className={cn(
        "w-10 sm:w-12 h-4 sm:h-5 rounded-full overflow-hidden relative shadow-[0_0_15px_rgba(255,255,255,0.12)] shrink-0 group/capsule",
        !showOnMobile && "hidden sm:block",
        className
      )}
    >
      {/* Dynamic Liquid Mesh Gradient Flow */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          background: `linear-gradient(120deg, ${color1} 0%, ${color2} 45%, ${color1} 75%, ${color2} 100%)`,
          backgroundSize: "240% 240%",
        }}
        animate={
          animated
            ? {
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }
            : undefined
        }
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Viscous Organic Fluid Blobs */}
      {animated && (
        <>
          <motion.div
            className="absolute -inset-1 opacity-70 mix-blend-screen pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 40% 40%, ${color2} 0%, transparent 65%)`,
              borderRadius: "44% 56% 62% 38% / 40% 48% 52% 60%",
            }}
            animate={{
              rotate: [0, 180, 360],
              scale: [1, 1.18, 0.96, 1],
              x: [-3, 3, -3],
              y: [-1.5, 1.5, -1.5],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute -inset-1 opacity-50 mix-blend-overlay pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 60% 60%, ${color1} 0%, transparent 70%)`,
              borderRadius: "58% 42% 40% 60% / 55% 60% 40% 45%",
            }}
            animate={{
              rotate: [360, 180, 0],
              scale: [1.1, 0.95, 1.15, 1.1],
              x: [2, -2, 2],
              y: [1, -1, 1],
            }}
            transition={{
              duration: 6.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Liquid Mercury / Glass Light Sheen Sweep */}
          <motion.div
            className="absolute inset-y-0 w-2/3 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[-25deg] pointer-events-none opacity-80"
            animate={{
              x: ["-120%", "220%"],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: [0.25, 1, 0.5, 1],
              repeatDelay: 1,
            }}
          />
        </>
      )}

      {/* Top Convex Specular Highlight (Liquid Droplet / Apple HIG Lens) */}
      <div className="absolute inset-0 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(0,0,0,0.5)] pointer-events-none" />
      <div className="absolute top-0.5 inset-x-1.5 h-[1px] rounded-full bg-white/40 blur-[0.5px] pointer-events-none" />
    </div>
  );
};
