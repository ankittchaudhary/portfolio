import type { Work } from "./Work.types";
import WorkCard from "./WorkCard/WorkCard";

interface FeaturedWorkProps {
    works: Work[];
}

const FeaturedWork = ({ works }: FeaturedWorkProps) => {
    const featuredWork = works[0];

    return (
        <>
            {featuredWork && (
                <section className="w-full">
                    <WorkCard work={featuredWork} />
                </section>
            )}
        </>
    )
}

export default FeaturedWork;