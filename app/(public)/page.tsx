import WhatIDo from "@/components/WhatIDo";
import FeaturedWork from "@/components/FeaturedWork";
import Hero from "@/components/features/Hero/Hero";
import Work from "@/components/features/Work";


export default function Home() {
    return (
        <div className="flex flex-col">
            <Hero />
            <Work />
            <WhatIDo />
            <FeaturedWork />
        </div>
    );
}   