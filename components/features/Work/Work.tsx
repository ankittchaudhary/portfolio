import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { works } from "./Work.config";
import WorkGrid from "./WorkGrid";
import FeaturedWork from "./FeaturedWork";

const Work = () => {
    const featuredWorks = works.filter((work) => work.featured);
    const regularWorks = works.filter((work) => !work.featured);
    return (
        <Section className="bg-black">
            <Container>
                <SectionHeader
                    eyebrow="Featured Work"
                    title="Selected Projects"
                    description="A collection of projects that reflect my passion for building scalable software, thoughtful user experiences, and modern web applications."
                />
                <div className="mt-16">
                    <FeaturedWork works={featuredWorks} />
                </div>

                <div className="mt-24">
                    <WorkGrid works={regularWorks} />
                </div>
            </Container>
        </Section>
    );
};

export default Work;