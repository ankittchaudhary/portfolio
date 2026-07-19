type HeroCTA = {
  primary: {
    label: string;
    href: string;
  };

  secondary: {
    label: string;
    href: string;
  };
};

type HeroScreen = {
  greeting: string;
  name: string;
  role: string;
};

type HeroSkill = {
  name: string;
  icon: string;
};

type ChatQuestion = {
  id: string;
  question: string;
  placeholder: string;
};

export type HeroConfig = {
  name: string;
  title: string;
  highlight: string;
  description: string;
  cta: HeroCTA;
  screen: HeroScreen;
  skills: HeroSkill[];
  chatForm: ChatQuestion[];
};

export const heroConfig: HeroConfig = {
  name: "ANKIT CHAUDHARY",
  title: "Building digital experiences that",
  highlight: "make an impact.",
  description: "I'm a creative developer focused on crafting clean, modern and user-centric websites & web applications.",

  cta: {
    primary: {
      label: "View My Work",
      href: "#work",
    },

    secondary: {
      label: "Download Resume",
      href: "/ankit_chaudhary_resume.pdf",
    },
  },

  screen: {
    greeting: "Hello 👋",
    name: "I'm Ankit",
    role: "Full Stack Developer",
  },

  skills: [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "TypeScript", icon: "typescript" },
    { name: "NestJS", icon: "nestjs" },
    { name: "Prisma", icon: "prisma" },
    { name: "Python", icon: "python" },
    { name: "Git", icon: "git" },
  ],

  chatForm: [
    { id: "name", question: "What is your name?", placeholder: "John Doe" },
    { id: "email", question: "What's the best email to reach you at?", placeholder: "john@example.com" },
    { id: "message", question: "How can I help you today?", placeholder: "I'd like to discuss a project..." },
  ],
};