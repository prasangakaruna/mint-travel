"use client";

import Image from "next/image";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  // dark variant = green logo (for white/solid backgrounds)
  // light variant = white logo (for dark/transparent backgrounds)
  const src = variant === "light" ? "/splash-dark.png" : "/splash.png";

  return (
    <Image
      src={src}
      alt="Mint Travel"
      width={120}
      height={40}
      className={`h-10 w-auto object-contain ${className}`}
      priority
    />
  );
}
