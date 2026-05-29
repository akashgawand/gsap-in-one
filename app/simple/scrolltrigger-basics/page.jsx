"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ScrollTriggerBasics = () => {
    const containerRef = useRef(null);

    useGSAP(() => {

        gsap.to(".page-header", {
            xPercent: -100,
            ease: "none",
            scrollTrigger: {
                trigger: ".scroll-section",  // pin the WRAPPER, not the h1
                start: "top top",            // pin when section hits top of viewport
                end: "+=3000",               // stay pinned for 3000px of scroll
                pin: true,                   // pins .scroll-section (the wrapper)
                scrub: 1,                    // 1s lag for smooth feel
                anticipatePin: 1,            // prevents jump when pin kicks in
                markers: true,
            },
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="bg-black">

            <div className="h-screen flex flex-col items-center justify-center gap-3">
                <p className="text-white/30 text-sm uppercase tracking-widest">
                    Scroll down
                </p>
                <i className="ri-arrow-down-line text-white/30 text-2xl animate-bounce" />
            </div>

            {/* This is what gets pinned — overflow-hidden clips the sliding text */}
            <div className="scroll-section h-screen overflow-hidden flex items-center">
                <h1 className="
                    page-header
                    text-[20rem]
                    whitespace-nowrap
                    font-bold
                    uppercase
                    text-purple-400
                    leading-none
                ">
                    ScrollTrigger Basics
                </h1>
            </div>

            <div className="h-screen" />

        </div>
    );
};

export default ScrollTriggerBasics;
