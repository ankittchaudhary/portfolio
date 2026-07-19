import { ArrowUpRight, DownloadIcon } from "lucide-react";
import { heroConfig } from "./Hero.config";

export default function HeroActions() {
  return (
    <div className="flex items-center gap-5 mt-3 flex-wrap">

      <a
        href={heroConfig.cta.primary.href}
        className="inline-flex items-center gap-2 bg-[#1a1a1a] text-[#f5f0eb] text-[13.5px] font-medium px-6 py-3 rounded-full transition-all duration-300 hover:bg-[#333] hover:scale-[1.03] active:scale-[0.97]"
      >
        {heroConfig.cta.primary.label}
        <ArrowUpRight size={18} />
      </a>

      <a
        href={heroConfig.cta.secondary.href}
        download
        className="inline-flex items-center gap-2 text-[#1a1a1a] text-[13.5px] font-medium border-b border-[#1a1a1a]/40 pb-0.5 transition-all duration-200 hover:border-[#1a1a1a] group"
      >
        {heroConfig.cta.secondary.label}

        <span className="transition-transform duration-200 group-hover:translate-y-0.5">
          <DownloadIcon size={18} />
        </span>

      </a>

    </div>
  );
}