import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import DynamicIsland from "./DynamicIsland";
import Screen from "./Screen";
import SideButtons from "./SideButtons";

export type IPhoneProps = {
  children: ReactNode;
  className?: string;
};

export default function IPhone({
  children,
  className,
}: IPhoneProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-fit select-none",
        className
      )}
    >
      {/* Outer Shadow */}
      <div className="rounded-[64px] bg-gradient-to-b from-zinc-300 via-zinc-100 to-zinc-400 p-[3px] shadow-[0_40px_90px_rgba(0,0,0,0.20)]">

        {/* Metal Frame */}
        <div className="relative rounded-[61px] bg-black p-[8px]">

          <SideButtons />

          {/* Screen */}
          <Screen className="md:w-[393px] md:h-[780px] w-[340px] h-[680px]">
            <div className="pointer-events-none absolute inset-0 rounded-[54px] bg-gradient-to-br from-white/10 via-transparent to-transparent z-10" />
            <DynamicIsland />
            {children}
          </Screen>

        </div>

      </div>
    </div>
  );
}