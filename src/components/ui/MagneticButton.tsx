"use client";

import { ReactNode } from "react";
import { useMagnetic } from "@/hooks/useGsap";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
}

export default function MagneticButton({
  children,
  className = "",
  strength = 0.3,
  onClick,
}: MagneticButtonProps) {
  const ref = useMagnetic(strength);

  return (
    <div ref={ref} className={`inline-block ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}
