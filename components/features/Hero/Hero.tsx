import Section from "@/components/layout/Section";
import Container from "@/components/layout/Container";
import HeroContent from "./HeroContent";
import HeroDevice from "./HeroDevice";
import HeroSocials from "./HeroSocials";
import SkillsOrbit from "./SkillsOrbit";

export default function Hero() {
    return (
        <Section className="bg-white">
            <Container className="flex flex-col gap-4 overflow-hidden relative min-h-[900px]">
                <HeroContent />
                
                <div className="my-12">
                  <SkillsOrbit>
                    <HeroDevice />
                  </SkillsOrbit>
                </div>
                
                <HeroSocials />
            </Container>

        </Section>
    );
};
