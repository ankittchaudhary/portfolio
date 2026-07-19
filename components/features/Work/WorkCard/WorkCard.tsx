import Image from 'next/image';
import type { Work } from '../Work.types'
import Badge from '@/components/ui/Badge';

interface WorkCardProps {
  work: Work;
  variant?: "default" | "featured";
}


const WorkCard = ({ work, variant }: WorkCardProps) => {
  const previewMedia = work.media[0]
  const isFeatured = variant === "featured";
  const articleClass = isFeatured ? "featured layout" : "regular layout";

  return (
    <article className="grid gap-12 lg:grid-cols-[1.4fr_1fr] items-center" >
      <div className="relative overflow-hidden rounded-3xl">
        {previewMedia &&
          <Image
            src={previewMedia.src}
            alt={previewMedia.alt}
            width={1200}
            height={675}
            className="h-full w-full object-cover"
          />
        }
      </div>

      <div className="flex flex-col justify-center gap-8">
        <header className="space-y-4">
          <h3 className="text-3xl font-semibold tracking-tight">{work.title}</h3>

          <p className="text-muted-foreground leading-7 max-w-prose">{work.description}</p>
        </header>

        <section className="flex flex-wrap gap-2">
          {/* Technologies */}
          <ul className="flex flex-wrap gap-3">
            {work.technologies.map((technology) => (
              <li key={technology.name}>
                <Badge>
                  {technology.name}
                </Badge>
              </li>
            ))}
          </ul>
        </section>

        <footer className="flex items-center gap-6">
          {/* Links */}
          {work.links.map((link, index) => (
            <a key={index} href={link.url} target='_blank' rel="noopener noreferrer">{link.label}</a>
          ))}
        </footer>
      </div>
    </article>
  );
};

export default WorkCard;