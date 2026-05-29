"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ─── helpers ─────────────────────────────────────────────── */

// plain per-character split (for blur / rotation / 3D — no clipping)
const Chars = ({ text }) =>
    text.split("").map((c, i) => (
        <span key={i} className="char inline-block">
            {c === " " ? " " : c}
        </span>
    ));

// per-line split wrapped in an overflow mask (agency style)
const MaskLine = ({ children }) => (
    <span className="block overflow-hidden pb-[0.1em]">
        <span className="line block">{children}</span>
    </span>
);

// little corner label for each section
const Tag = ({ n, title, desc }) => (
    <div className="absolute top-10 left-10 font-mono text-[11px] leading-relaxed">
        <span className="text-white/70 tracking-[0.3em]">LEVEL {n}</span>
        <span className="text-white/30"> — {title}</span>
        <p className="mt-2 max-w-[260px] text-white/20">{desc}</p>
    </div>
);

const Section = ({ className, children, ...rest }) => (
    <section
        className={`relative h-screen w-full flex flex-col items-center justify-center overflow-hidden ${className}`}
        {...rest}
    >
        {children}
    </section>
);

const H = "uppercase font-black leading-[0.85] tracking-[-0.03em] text-center";
const SIZE = "text-[clamp(2.5rem,12vw,11rem)]";

/* ─── page ────────────────────────────────────────────────── */

const TextReveal = () => {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            const trig = (cls) => ({
                trigger: cls,
                start: "top 65%",
                toggleActions: "play none none reverse",
            });

            /* Level 2 — Professional Agency Style (line masks) */
            gsap.from(".level2 .line", {
                yPercent: 100,
                duration: 1.2,
                stagger: 0.1,
                ease: "power4.out",
              scrollTrigger: trig(".level2"),
                
            });

            /* Level 3 — Character Reveal */
            gsap.from(".level3 .char", {
                yPercent: 120,
                rotateZ: 10,
                opacity: 0,
                stagger: 0.02,
                ease: "power4.out",
                scrollTrigger: trig(".level3"),
            });

            /* Level 4 — Blur + Reveal */
            gsap.from(".level4 .char", {
                yPercent: 100,
                filter: "blur(10px)",
                opacity: 0,
                stagger: 0.02,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: trig(".level4"),
            });

            /* Level 5 — Dual Layer Reveal (top layer slides away) */
            gsap.to(".level5 .overlay", {
                yPercent: -100,
                duration: 1.4,
                ease: "power4.inOut",
                scrollTrigger: trig(".level5"),
            });

            /* Level 6 — Clip Path Reveal */
            gsap.from(".level6 .title", {
                clipPath: "inset(0 100% 0 0)",
                duration: 1.5,
                ease: "power4.out",
                scrollTrigger: trig(".level6"),
            });

            /* Level 7 — 3D Text Reveal */
            gsap.from(".level7 .char", {
                z: -500,
                rotationX: 90,
                opacity: 0,
                stagger: 0.03,
                duration: 1,
                transformPerspective: 1000,
                ease: "power3.out",
                scrollTrigger: trig(".level7"),
            });

            /* Level 8 — Production-Quality Luxury */
            gsap.from(".level8 .char", {
                yPercent: 120,
                rotateX: 90,
                filter: "blur(8px)",
                opacity: 0,
                duration: 1.2,
                stagger: { amount: 0.5 },
                transformPerspective: 1000,
                ease: "power4.out",
                scrollTrigger: trig(".level8"),
            });
        },
        { scope: containerRef }
    );

    return (
        <div ref={containerRef} className="bg-black text-white">

            {/* ── HERO ─────────────────────────────────────── */}
            <Section className="">
                <p className="font-mono text-[11px] tracking-[0.6em] text-white/30 uppercase mb-8">
                    Text Reveal — 7 Levels
                </p>
                <h1 className={`${H} text-[clamp(3rem,15vw,14rem)]`}>
                    Scroll
                </h1>
                <div className="absolute bottom-10 flex flex-col items-center gap-2">
                    <span className="font-mono text-[8px] tracking-[0.5em] text-white/25 uppercase">
                        down
                    </span>
                    <div className="w-px h-12 bg-white/20 animate-pulse" />
                </div>
            </Section>

            {/* ── LEVEL 2 — Agency line masks ─────────────── */}
            <Section className="level2">
                <Tag n="02" title="Agency Style" desc="Each line wrapped in a mask. Used by many modern studios." />
                <h1 className={`${H} ${SIZE}`}>
                    <MaskLine>Design</MaskLine>
                    <MaskLine>Without</MaskLine>
                    <MaskLine>Limits</MaskLine>
                </h1>
            </Section>

            {/* ── LEVEL 3 — Character reveal ──────────────── */}
            <Section className="level3">
                <Tag n="03" title="Character Reveal" desc="Split into characters. Every character feels alive." />
                <h1 className={`${H} ${SIZE}`}>
                    <Chars text="ALIVE" />
                </h1>
            </Section>

            {/* ── LEVEL 4 — Blur + reveal ─────────────────── */}
            <Section className="level4">
                <Tag n="04" title="Blur + Reveal" desc="Characters start blurred and sharpen while moving. Very premium." />
                <h1 className={`${H} ${SIZE}`}>
                    <Chars text="FOCUS" />
                </h1>
            </Section>

            {/* ── LEVEL 5 — Dual layer reveal ─────────────── */}
            <Section className="level5">
                <Tag n="05" title="Dual Layer" desc="Two copies of the text. The top layer slides away revealing the bottom." />
                <div className="relative inline-block">
                    {/* bottom layer — revealed underneath */}
                    <h1 className={`${H} ${SIZE} text-lime-400`}>AKASH</h1>
                    {/* top layer — slides up out of its mask */}
                    <span className="absolute inset-0 overflow-hidden">
                        <h1 className={`overlay ${H} ${SIZE} text-white`}>AKASH</h1>
                    </span>
                </div>
            </Section>

            {/* ── LEVEL 6 — Clip path reveal ──────────────── */}
            <Section className="level6">
                <Tag n="06" title="Clip Path" desc="Reveal text through a mask instead of moving it. Much smoother." />
                <h1
                    className={`title ${H} ${SIZE}`}
                    style={{ clipPath: "inset(0 0 0 0)" }}
                >
                    Reveal
                </h1>
            </Section>

            {/* ── LEVEL 7 — 3D text reveal ────────────────── */}
            <Section className="level7" style={{ perspective: "1000px" }}>
                <Tag n="07" title="3D Reveal" desc="Characters rotate in from depth. Used carefully — it can look cheesy." />
                <h1 className={`${H} ${SIZE}`} style={{ transformStyle: "preserve-3d" }}>
                    <Chars text="DEPTH" />
                </h1>
            </Section>

            {/* ── LEVEL 8 — Luxury combination ────────────── */}
            <Section className="level8" style={{ perspective: "1200px" }}>
                <Tag n="08" title="Luxury" desc="Everything combined: slide, rotate, blur, fade. Production quality." />
                <h1
                    className={`${H} text-[clamp(2rem,9vw,8rem)]`}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    <Chars text="PERFECTION" />
                </h1>
            </Section>

            {/* ── OUTRO ───────────────────────────────────── */}
            <Section className="">
                <p className="font-mono text-[10px] tracking-[0.5em] text-white/20 uppercase">
                    fin —
                </p>
            </Section>
        </div>
    );
};

export default TextReveal;
