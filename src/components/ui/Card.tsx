import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

export function Card({ children }: CardProps) {
  return (
    <div className="w-full max-w-sm p-8 bg-gray-900 rounded-2xl shadow-lg">
      {children}
    </div>
  );
}
