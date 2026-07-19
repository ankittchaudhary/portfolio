import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DownloadIcon, ArrowUpRight, MailIcon } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaRegEnvelope } from 'react-icons/fa';


export default function HomeHero() {
    return (
        <section className="min-h-[700px] flex items-center bg-white pt-20">
            <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12 py-12  ">

                <div className="flex flex-col max-w-4xl items-center space-y-6">
                    <p className="uppercase tracking-[3px] text-sm font-medium text-zinc-500">
                        ANKIT CHAUDHARY
                    </p>
                    <h1 className="text-5xl md:text-7xl text-center font-semibold tracking-tight leading-[1.01] text-zinc-800">
                        Building digital
                        experiences that<span className="italic font-normal font-serif"> make
                            an impact. </span>
                    </h1>

                    <p className="text-lg text-zinc-600 text-center max-w-2xl">
                        I&apos;m a creative developer focused on crafting clean, modern and user-centric websites & web-applications.
                    </p>

                    {/* Buttons & Socials... */}
                    <div className="flex items-center gap-5 mt-3 flex-wrap">
                        <a
                            href="#work"
                            className="inline-flex items-center gap-2 bg-[#1a1a1a] text-[#f5f0eb] text-[13.5px] font-medium px-6 py-3 rounded-full transition-all duration-300 hover:bg-[#333] hover:scale-[1.03] active:scale-[0.97]"
                        >
                            View My Work
                            <ArrowUpRight />
                        </a>

                        <a
                            href="/ankit_chaudhary_resume.pdf"
                            download
                            className="inline-flex items-center gap-2 text-[#1a1a1a] text-[13.5px] font-medium border-b border-[#1a1a1a]/40 pb-0.5 transition-all duration-200 hover:border-[#1a1a1a] group"
                        >
                            Download Resume
                            <span className="transition-transform duration-200 group-hover:translate-y-0.5">
                                <DownloadIcon />
                            </span>
                        </a>
                    </div>

                </div>

                <div className="mx-auto relative">
                    <div className="relative pointer-events-none select-none ">
                        <div className="border-2 shadow-xl shadow-gray-300 border-gray-400  w-fit h-fit rounded-[58px] md:rounded-[60px] overflow-hidden bg-linear-to-b from-pink-100 via-pink-50 to-white">
                            <div className="w-[360px] md:w-[393px] min-h-[720px] md:min-h-[780px] border-black border-10 inset-0 rounded-[56px] md:rounded-[58px]">
                                {/*Dynamic Island*/}
                                <div className="w-[126px] h-8 bg-black mx-auto mt-3 rounded-full relative">
                                    <div className="absolute left-2 bg-gray-800 w-4 h-4 top-1/2 -translate-y-1/2 rounded-full">
                                        <Image
                                            src="/camera_lens.png"
                                            fill
                                            alt=""
                                        />
                                    </div>
                                </div>
                                <div className="bg-red-800 w-full h-full ">

                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="mx-auto">
                    <p className="text-[10px] text-center font-semibold tracking-[0.22em] text-[#1a1a1a]/40 uppercase mb-3">
                        Let's Connect
                    </p>
                    <div className="flex items-center gap-4">
                        {[
                            { icon: <FaLinkedin size={28} />, href: "https://linkedin.com", label: "LinkedIn" },
                            { icon: <FaGithub size={28} />, href: "https://github.com", label: "GitHub" },
                            { icon: <FaInstagram size={28} />, href: "https://linkedin.com", label: "Instagram" },
                            { icon: <FaRegEnvelope size={28} />, href: "mailto:hello@ankitchaudhary.com", label: "Email" },
                        ].map(({ icon, href, label }) => (
                            <a
                                key={label}
                                href={href}
                                aria-label={label}
                                target={href.startsWith("http") ? "_blank" : undefined}
                                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                                className="w-9 h-9 flex text-zinc-800 items-center justify-center transition-all duration-300  hover:-translate-y-1"
                            >
                                {icon}
                            </a>
                        ))}
                    </div>
                </div>

            </div>

        </section>
    );
};
