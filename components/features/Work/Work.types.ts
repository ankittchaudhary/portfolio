import { ReactNode } from "react";

export type WorkCategory =
  | "personal"
  | "professional"
  | "freelance"
  | "opensource"
  | "experiment";

export interface Technology {
  name: string;
  icon?: ReactNode;
  website?: string;
  color?: string;
}

export interface WorkMedia {
  src: string;
  alt: string;
}

export interface WorkLink {
  label: string;
  url: string;
}

export interface Work {
  id: string;
  title: string;
  description: string;

  category: WorkCategory;

  featured: boolean;

  technologies: Technology[];

  media: WorkMedia[];

  links: WorkLink[];
}