import { heroConfig } from "../Hero.config";
import { MessageSquare } from "lucide-react";

export default function HeroScreenProfile({ onContactClick }: { onContactClick?: () => void }) {
    return (
        <div className="flex flex-col items-center">
            {/* Avatar / Video */}
            <div className="mb-8 h-28 w-28 overflow-hidden rounded-full bg-zinc-800 shadow-xl ring-4 ring-zinc-900/50">
                <video 
                    src="/placeholder-video.mp4" 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="size-full object-cover"
                />
            </div>

            {/* Greeting */}
            <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                {heroConfig.screen.greeting}
            </p>

            {/* Name */}
            <h2 className="mt-4 text-3xl font-semibold">
                {heroConfig.screen.name}
            </h2>

            {/* Role */}
            <p className="mt-3 text-center text-zinc-400">
                {heroConfig.screen.role}
            </p>
            
            {/* Contact Button */}
            <button 
                onClick={onContactClick}
                className="mt-8 flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-105 active:scale-95"
            >
                <MessageSquare size={16} />
                Contact Me
            </button>
        </div>
    );
}