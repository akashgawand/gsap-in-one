"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const NAVS = [
    {
        label: "Simple",
        href: "/simple",
        accent: "#a855f7",
        iconBg: "rgba(168,85,247,0.15)",
        iconBorder: "rgba(168,85,247,0.35)",
        icon: "ri-leaf-line",
        description: "Perfect for getting started with the core GSAP concepts.",
        items: [
            { label: "ScrollTrigger Basics", href: "/simple/scrolltrigger-basics" },
            { label: "Stagger Animation",    href: "/simple/stagger-animation" },
            { label: "Fade In / Out",        href: "/simple/fade-in-out" },
            { label: "Slide In / Out",       href: "/simple/slide-in-out" },
            { label: "Scale Animation",      href: "/simple/scale-animation" },
            { label: "Text Reveal",          href: "/simple/text-reveal" },
            { label: "Hover Animation",      href: "/simple/hover-animation" },
            { label: "Timeline Basics",      href: "/simple/timeline-basics" },
        ],
    },
    {
        label: "Hard",
        href: "/hard",
        accent: "#f97316",
        iconBg: "rgba(249,115,22,0.15)",
        iconBorder: "rgba(249,115,22,0.35)",
        icon: "ri-flashlight-line",
        description: "Level up with more advanced GSAP techniques.",
        items: [
            { label: "Pinning Sections",        href: "/hard/pinning-sections" },
            { label: "Scrub Animations",         href: "/hard/scrub-animations" },
            { label: "Horizontal Scroll",        href: "/hard/horizontal-scroll" },
            { label: "Scroll-Synced Timelines",  href: "/hard/scroll-synced-timelines" },
            { label: "Parallax Effects",         href: "/hard/parallax-effects" },
            { label: "Sticky Animations",        href: "/hard/sticky-animations" },
            { label: "Animation Callbacks",      href: "/hard/animation-callbacks" },
            { label: "Advanced Timelines",       href: "/hard/advanced-timelines" },
        ],
    },
    {
        label: "Real Shit",
        href: "/real-shit",
        accent: "#ec4899",
        iconBg: "rgba(236,72,153,0.15)",
        iconBorder: "rgba(236,72,153,0.35)",
        icon: "ri-fire-line",
        description: "Production-level animations that hit different.",
        items: [
            { label: "Smooth Scroll Experiences", href: "/real-shit/smooth-scroll-experiences" },
            { label: "Page Transitions",           href: "/real-shit/page-transitions" },
            { label: "Three.js + GSAP",            href: "/real-shit/threejs-gsap" },
            { label: "Custom Cursor",              href: "/real-shit/custom-cursor" },
            { label: "Complex Stagger Effects",    href: "/real-shit/complex-stagger-effects" },
            { label: "Scroll-Based Storytelling",  href: "/real-shit/scroll-based-storytelling" },
            { label: "Performance Optimization",   href: "/real-shit/performance-optimization" },
            { label: "Advanced Frameworks",        href: "/real-shit/advanced-frameworks" },
        ],
    },
];

const Navbar = () => {

    const navRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [displayedNav, setDisplayedNav] = useState(null);
    const leaveTimer = useRef(null);
    const contentClearTimer = useRef(null);

    useGSAP(() => {
        const links = gsap.utils.toArray(".nav-item");
        gsap.set(links, { y: -10, opacity: 0 });
        gsap.to(links, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" });
    }, { scope: navRef });

    const handleEnter = (nav) => {
        clearTimeout(leaveTimer.current);
        clearTimeout(contentClearTimer.current);
        setIsOpen(true);
        setDisplayedNav(nav);
    };

    const handleLeave = () => {
        leaveTimer.current = setTimeout(() => {
            setIsOpen(false);
            contentClearTimer.current = setTimeout(() => setDisplayedNav(null), 200);
        }, 150);
    };

    return (

        <div
            ref={navRef}
            className="absolute fixed top-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center"
            onMouseLeave={handleLeave}
        >

            <nav className="
                flex items-center gap-2
                px-3 py-3
                rounded-full
                bg-white/[0.04]
                backdrop-blur-xl
                border border-white/10
                shadow-[0_8px_40px_rgba(0,0,0,0.45)]
            ">
                {NAVS.map((nav) => (
                    <Link
                        key={nav.href}
                        href={nav.href}
                        onMouseEnter={() => handleEnter(nav)}
                        className={`
                            nav-item
                            relative px-5 py-1
                            rounded-full
                            text-lg font-medium
                            transition-colors duration-200
                            transform-gpu will-change-transform
                            ${displayedNav?.label === nav.label && isOpen
                                ? "text-white ring-1 ring-inset ring-white/25"
                                : "text-white/80 hover:text-white hover:bg-white/5"
                            }
                        `}
                    >
                        {nav.label}
                    </Link>
                ))}
            </nav>

            <div
                onMouseEnter={() => {
                    clearTimeout(leaveTimer.current);
                    clearTimeout(contentClearTimer.current);
                }}
                className={`
                    mt-3 w-150
                    rounded-2xl
                    bg-[#161422]/95
                    backdrop-blur-xl
                    border border-white/10
                    shadow-[0_20px_60px_rgba(0,0,0,0.6)]
                    transition-all duration-200 ease-out
                    ${isOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-2 pointer-events-none"
                    }
                `}
            >
                {displayedNav && (
                    <div className="p-6 flex gap-6">

                        <div className="shrink-0 w-44">
                            <div
                                className="w-15 h-15 rounded-2xl flex items-center justify-center mb-4"
                                style={{
                                    backgroundColor: displayedNav.iconBg,
                                    border: `1px solid ${displayedNav.iconBorder}`,
                                    color: displayedNav.accent,
                                }}
                            >
                                <i className={`${displayedNav.icon} text-[26px]`} />
                            </div>
                            <h3 className="text-xl font-bold mb-2" style={{ color: displayedNav.accent }}>
                                {displayedNav.label}
                            </h3>
                            <p className="text-sm text-white/45 leading-relaxed">
                                {displayedNav.description}
                            </p>
                        </div>

                        <div className="w-px bg-white/10 self-stretch shrink-0" />

                        <div className="flex-1 grid grid-cols-2 gap-x-4 gap-y-2.5 content-start py-1">
                            {displayedNav.items.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="flex items-center gap-2 group"
                                >
                                    <span
                                        className="w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-150 group-hover:scale-125"
                                        style={{ backgroundColor: displayedNav.accent }}
                                    />
                                    <span className="text-sm text-white/65 group-hover:text-white/90 transition-colors duration-150">
                                        {item.label}
                                    </span>
                                </Link>
                            ))}
                        </div>

                    </div>
                )}
            </div>

        </div>
    );
};

export default Navbar;
