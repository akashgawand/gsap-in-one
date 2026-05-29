"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const LESSONS = [
    {
        number: "01",
        label: "ScrollTrigger Basics",
        href: "/simple/scrolltrigger-basics",
        description: "Trigger animations as elements enter the viewport.",
    },
    {
        number: "02",
        label: "Stagger Animation",
        href: "/simple/stagger-animation",
        description: "Animate multiple elements with a cascading time offset.",
    },
    {
        number: "03",
        label: "Fade In / Out",
        href: "/simple/fade-in-out",
        description: "Control opacity over time for smooth appear effects.",
    },
    {
        number: "04",
        label: "Slide In / Out",
        href: "/simple/slide-in-out",
        description: "Move elements in from any direction off-screen.",
    },
    {
        number: "05",
        label: "Scale Animation",
        href: "/simple/scale-animation",
        description: "Grow and shrink elements with eased transitions.",
    },
    {
        number: "06",
        label: "Text Reveal",
        href: "/simple/text-reveal",
        description: "Reveal text word by word or character by character.",
    },
    {
        number: "07",
        label: "Hover Animation",
        href: "/simple/hover-animation",
        description: "React to mouse hover with fluid GSAP transitions.",
    },
    {
        number: "08",
        label: "Timeline Basics",
        href: "/simple/timeline-basics",
        description: "Chain multiple animations in a controlled sequence.",
    },
];

const SimplePage = () => {

    const pageRef = useRef(null);

    useGSAP(() => {
        gsap.set(".page-header", { opacity: 0, y: -20 });
        gsap.set(".lesson-card", { opacity: 0, y: 30 });

        const tl = gsap.timeline();

        tl.to(".page-header", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
        })
        .to(".lesson-card", {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: "power2.out",
        }, "+=0.1");

    }, { scope: pageRef });

    return (
        <div ref={pageRef} className="min-h-screen px-10 pt-36 pb-20">

            <div className="page-header max-w-2xl mb-14">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.35)" }}>
                        <i className="ri-leaf-line text-xl" style={{ color: "#a855f7" }} />
                    </div>
                    <span className="text-sm font-medium text-white/40 tracking-widest uppercase">Simple</span>
                </div>

                <h1 className="text-5xl font-bold text-white mb-4">
                    Core GSAP Concepts
                </h1>
                <p className="text-lg text-white/50 leading-relaxed">
                    Start here. These 8 lessons cover everything you need to
                    understand how GSAP thinks — before moving to the harder stuff.
                </p>
            </div>

            <div className="grid grid-cols-4 gap-4 w-full max-w-6xl">
                {LESSONS.map((lesson) => (
                    <Link
                        key={lesson.href}
                        href={lesson.href}
                        className="
                            lesson-card
                            group
                            flex flex-col justify-between
                            p-6 rounded-2xl
                            bg-white/6
                            border border-white/12
                            hover:bg-white/10
                            hover:border-purple-500/40
                            transition-colors duration-200
                        "
                    >
                        <div>
                            <span className="text-xs font-mono text-white/20 mb-4 block">
                                {lesson.number}
                            </span>
                            <h3 className="text-base font-semibold text-white/85 mb-2 group-hover:text-white transition-colors duration-200">
                                {lesson.label}
                            </h3>
                            <p className="text-sm text-white/35 leading-relaxed">
                                {lesson.description}
                            </p>
                        </div>

                        <div className="mt-6 flex items-center gap-1 text-purple-400/50 group-hover:text-purple-400 transition-colors duration-200">
                            <span className="text-xs font-medium">Start lesson</span>
                            <i className="ri-arrow-right-line text-sm translate-x-0 group-hover:translate-x-1 transition-transform duration-200" />
                        </div>
                    </Link>
                ))}
            </div>

        </div>
    );
};

export default SimplePage;
