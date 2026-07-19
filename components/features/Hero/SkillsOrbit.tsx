import Orbit from "@/components/ui/Orbit";
import { heroConfig } from "./Hero.config";
import { SiReact, SiNextdotjs, SiTypescript, SiNestjs, SiPrisma, SiPython, SiGit } from "react-icons/si";
import { ReactNode } from "react";

const iconMap: Record<string, ReactNode> = {
  react: <SiReact className="text-blue-500" />,
  nextjs: <SiNextdotjs className="text-black dark:text-white" />,
  typescript: <SiTypescript className="text-blue-600" />,
  nestjs: <SiNestjs className="text-red-600" />,
  prisma: <SiPrisma className="text-teal-500" />,
  python: <SiPython className="text-yellow-500" />,
  git: <SiGit className="text-orange-500" />
};

export default function SkillsOrbit({ children }: { children: ReactNode }) {
  const innerSkills = heroConfig.skills.slice(0, 3);
  const outerSkills = heroConfig.skills.slice(3);

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      
      {/* Inner Orbit */}
      <Orbit duration={20} radius={180} reverse>
        {innerSkills.map((skill) => (
          <div key={skill.name} className="flex size-[40px] items-center justify-center rounded-full bg-white dark:bg-zinc-900 shadow-md">
            {iconMap[skill.icon]}
          </div>
        ))}
      </Orbit>

      {/* Outer Orbit */}
      <Orbit duration={30} radius={260}>
        {outerSkills.map((skill) => (
          <div key={skill.name} className="flex size-[40px] items-center justify-center rounded-full bg-white dark:bg-zinc-900 shadow-md">
            {iconMap[skill.icon]}
          </div>
        ))}
      </Orbit>

      {/* The Central Element (IPhone Mockup) */}
      <div className="relative z-10">
        {children}
      </div>
      
    </div>
  );
}
