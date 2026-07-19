import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ScreenProps = {
  children: ReactNode;
  className?: string;
};

export default function Screen({
  children,
  className,
}: ScreenProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[54px] bg-black",
        className
      )}
    >
      {children}
    </div>
  );
}