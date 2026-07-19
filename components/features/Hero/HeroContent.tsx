import { heroConfig } from "./Hero.config";
import HeroActions from "./HeroActions";

export default function HeroContent() {
  return (
    <div className="flex flex-col max-w-4xl items-center space-y-6 mx-auto">
      <p className="uppercase tracking-[3px] text-sm font-medium text-zinc-500">
        {heroConfig.name}
      </p>

      <h1 className="text-5xl md:text-7xl text-center font-semibold tracking-tight leading-[1.01] text-zinc-800">
        {heroConfig.title}{" "}
        <span className="italic font-normal font-serif">
          {heroConfig.highlight}
        </span>
      </h1>

      <p className="text-lg text-zinc-600 text-center max-w-2xl">
        {heroConfig.description}
      </p>

      <HeroActions /> 
    </div>
  );
}