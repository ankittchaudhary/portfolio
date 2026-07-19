import { Work } from "./Work.types";
import WorkCard from "./WorkCard/WorkCard";

interface WorkGridProps {
    works: Work[];
}

const WorkGrid = ({ works }: WorkGridProps) => {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {works.map((work) => (
        <WorkCard key={work.id} work={work} />
      ))}
    </div>
  );
};

export default WorkGrid;