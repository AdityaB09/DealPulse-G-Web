import { ReactNode } from "react";

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex-1 max-w-6xl mx-auto w-full">
      {children}
    </div>
  );
}
