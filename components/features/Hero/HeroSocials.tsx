import { FaGithub, FaInstagram, FaLinkedin, FaRegEnvelope } from 'react-icons/fa';

export default function HeroSocials() {
  return (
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
  );
}