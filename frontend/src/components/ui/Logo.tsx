import React from "react";
import LogoIcon from "@/components/ui/LogoIcon";

interface LogoProps {
  className?: string;
  iconSize?: string;
  terminalTextClass?: string;
  labsTextClass?: string;
  dashClass?: string;
}

export default function Logo({
  className = "flex items-center gap-3 group",
  iconSize = "w-8 h-8 md:w-11 md:h-11",
  terminalTextClass = "text-xl md:text-3xl font-black italic text-[#081F2C] tracking-wide",
  labsTextClass = "text-[10px] md:text-sm font-semibold italic text-[#0F8B8D] tracking-[0.25em] uppercase",
  dashClass = "h-[2px] w-6 md:w-10 bg-[#0F8B8D]",
}: LogoProps) {
  return (
    <div className={className}>
      <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <LogoIcon className={iconSize} />
      </div>
      <div className="flex flex-col justify-center leading-none mt-1">
        <span className={terminalTextClass} style={{ fontFamily: "Arial, sans-serif" }}>
          TERMINAL
        </span>
        <div className="flex items-center justify-center gap-2 mt-1">
          <span className={dashClass}></span>
          <span className={labsTextClass} style={{ fontFamily: "Arial, sans-serif" }}>
            LABS
          </span>
          <span className={dashClass}></span>
        </div>
      </div>
    </div>
  );
}
