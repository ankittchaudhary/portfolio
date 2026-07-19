"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeroScreenProfile from "./HeroScreenProfile";
import HeroScreenChat from "./HeroScreenChat";

type ViewState = 'profile' | 'chat';

export default function HeroScreen() {
    const [view, setView] = useState<ViewState>('profile');

    return (
        <div className="flex h-full flex-col bg-zinc-950 text-white relative overflow-hidden">
            {/* Safe Area */}
            <div className="h-14 shrink-0" />

            {/* Main Content */}
            <div className="relative flex flex-1 flex-col overflow-hidden">
                <AnimatePresence mode="wait">
                    {view === 'profile' ? (
                        <motion.div
                            key="profile"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                            className="flex h-full flex-col items-center justify-center px-8"
                        >
                            <HeroScreenProfile onContactClick={() => setView('chat')} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 50 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0 flex flex-col bg-zinc-950"
                        >
                            <HeroScreenChat onFinish={() => setView('profile')} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom */}
            <div className="h-16 shrink-0 " />
        </div>
    );
}