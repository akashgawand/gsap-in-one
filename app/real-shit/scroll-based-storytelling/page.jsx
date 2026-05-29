"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TOTAL = 218;
const DIR = "/ezgif-1adba06e19902dbd-jpg";

const CHAPTERS = [
    {
        range: [0, 54],
        num: "01",
        label: "DISCOVERY",
        headline: "The Market\nNever Sleeps",
        body: "Trillions move in milliseconds.\nWhile the world rests, the charts breathe.",
        align: "left",
    },
    {
        range: [55, 109],
        num: "02",
        label: "SIGNAL",
        headline: "Every Candle\nTells a Story",
        body: "Green. Red. Wick. Body.\nThe language of markets is written in wax.",
        align: "right",
    },
    {
        range: [110, 163],
        num: "03",
        label: "DISCIPLINE",
        headline: "Risk. Reward.\nRepeat.",
        body: "One trade is noise.\nA thousand trades is a system.",
        align: "left",
    },
    {
        range: [164, 217],
        num: "04",
        label: "EDGE",
        headline: "Your Alpha\nStarts Here",
        body: "Stop reacting. Start anticipating.\nThe edge belongs to those who prepared.",
        align: "center",
    },
];

export default function ScrollBaseStory() {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const imgsRef = useRef([]);
    const frameRef = useRef(0);
    const drawRef = useRef(null);
    const [loadPct, setLoadPct] = useState(0);
    const [loaded, setLoaded] = useState(false);

    // ── 1. Preload all frames ──────────────────────────────────
    useEffect(() => {
        let done = 0;
        imgsRef.current = Array.from({ length: TOTAL }, (_, i) => {
            const img = new Image();
            img.src = `${DIR}/${i + 1}.jpg`;
            img.onload = img.onerror = () => {
                done++;
                setLoadPct(Math.round((done / TOTAL) * 100));
                if (done === TOTAL) setLoaded(true);
            };
            return img;
        });
    }, []);

    // ── 2. Canvas draw function (stored in ref so resize can call it) ──
    useEffect(() => {
        drawRef.current = (idx) => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            const img = imgsRef.current[Math.max(0, Math.min(TOTAL - 1, idx))];
            if (!img?.complete || !img.naturalWidth) return;
            const { width: cw, height: ch } = canvas;
            ctx.clearRect(0, 0, cw, ch);
            const ir = img.naturalWidth / img.naturalHeight;
            const cr = cw / ch;
            let dw, dh;
            if (ir > cr) { dh = ch; dw = ch * ir; }
            else { dw = cw; dh = cw / ir; }
            ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
        };
    });

    // ── 3. Canvas resize ──────────────────────────────────────
    useEffect(() => {
        const resize = () => {
            const c = canvasRef.current;
            if (!c) return;
            c.width = window.innerWidth;
            c.height = window.innerHeight;
            drawRef.current?.(frameRef.current);
        };
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    // ── 4. GSAP setup (fires once frames are ready) ───────────
    useGSAP(() => {
        if (!loaded) return;

        drawRef.current(0);

        // Hero entrance
        gsap.from("[data-hero]", {
            yPercent: 110,
            duration: 1.15,
            stagger: 0.08,
            ease: "power4.out",
        });
        gsap.from("[data-sub]", {
            opacity: 0,
            y: 16,
            delay: 0.55,
            duration: 1,
            stagger: 0.07,
            ease: "power2.out",
        });

        // Frame scrub tied to scroll — pin: true makes GSAP handle pinning
        // (immune to ancestor overflow:hidden, unlike CSS sticky)
        let last = -1;
        ScrollTrigger.create({
            trigger: ".canvas-section",
            start: "top top",
            end: "+=5000",
            pin: true,
            anticipatePin: 1,
            scrub: 0.5,
            onUpdate(self) {
                const f = Math.round(self.progress * (TOTAL - 1));
                if (f !== last) {
                    last = f;
                    frameRef.current = f;
                    drawRef.current(f);
                }

                // Slim progress pill on the right edge
                const prg = document.getElementById("prg");
                if (prg) prg.style.height = `${self.progress * 100}%`;

                // Chapter text fade in / fade out
                CHAPTERS.forEach((ch, idx) => {
                    const el = document.getElementById(`ch${idx}`);
                    if (!el) return;
                    const [s, e] = ch.range;
                    const FADE = 14;
                    let op = 0;
                    if (f >= s && f <= e) {
                        op = Math.min(
                            Math.min(1, (f - s) / FADE),
                            Math.min(1, (e - f) / FADE)
                        );
                    }
                    el.style.opacity = op;
                    el.style.transform = `translateY(${(1 - op) * 22}px)`;
                });
            },
        });

        // Outro entrance on scroll into view
        gsap.from("[data-outro]", {
            y: 36,
            opacity: 0,
            stagger: 0.11,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".outro",
                start: "top 80%",
                end: "top 25%",
                scrub: 0.6,
            },
        });

    }, { scope: containerRef, dependencies: [loaded] });

    return (
        <div ref={containerRef} className="bg-black text-white">

            {/* ── LOADING OVERLAY ──────────────────────────────── */}
            <div
                className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center gap-8 transition-opacity duration-700"
                style={{ opacity: loaded ? 0 : 1, pointerEvents: loaded ? "none" : "all" }}
            >
                <span className="font-mono text-[9px] tracking-[0.7em] uppercase text-white/25">
                    Initializing
                </span>
                <div className="relative h-px w-44 bg-white/10">
                    <div
                        className="absolute inset-y-0 left-0 bg-white/60"
                        style={{ width: `${loadPct}%`, transition: "width 120ms linear" }}
                    />
                </div>
                <span className="font-mono text-[11px] tabular-nums text-white/15">
                    {String(loadPct).padStart(3, "0")} / 100
                </span>
            </div>

            {/* ── HERO ─────────────────────────────────────────── */}
            <section className="h-screen relative flex flex-col justify-end pb-16 px-10 md:px-20 overflow-hidden">
                {/* ambient glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_15%_55%,rgba(255,255,255,0.025),transparent)]" />

                {/* top bar */}
                <div
                    data-sub
                    className="absolute top-8 left-10 right-10 md:left-20 md:right-20 flex justify-between font-mono text-[8px] tracking-[0.45em] uppercase text-white/20"
                >
                    <span>Apex Markets</span>
                    <span>Scroll Experience</span>
                </div>

                {/* main headline — each word wrapped for slide-up mask */}
                <div className="mb-8 leading-none">
                    <div className="overflow-hidden">
                        <span
                            data-hero
                            className="block text-[14vw] font-black tracking-[-0.04em] uppercase leading-[0.9]"
                        >
                            Trade
                        </span>
                    </div>
                    <div className="overflow-hidden">
                        <span
                            data-hero
                            className="block text-[14vw] font-black tracking-[-0.04em] uppercase leading-[0.9]"
                            style={{ color: "rgba(255,255,255,0.1)" }}
                        >
                            Smarter
                        </span>
                    </div>
                </div>

                {/* bottom row */}
                <div className="flex items-end justify-between">
                    <p data-sub className="text-xs text-white/30 max-w-xs leading-relaxed">
                        Institutional-grade analytics.<br />
                        Built for those who move first.
                    </p>
                    <div data-sub className="flex flex-col items-center gap-2">
                        <span className="font-mono text-[7px] tracking-[0.45em] uppercase text-white/20">
                            scroll
                        </span>
                        <div className="w-px h-12 bg-white/20 animate-pulse" />
                    </div>
                </div>
            </section>

            {/* ── PINNED CANVAS SECTION ────────────────────────── */}
            {/* GSAP pins this element via pin:true — no CSS sticky needed */}
            <div className="canvas-section h-screen overflow-hidden relative">

                    {/* Canvas — frames drawn here */}
                    <canvas ref={canvasRef} className="absolute inset-0" />

                    {/* Vignette overlays */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />
                        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />
                        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-black to-transparent" />
                    </div>

                    {/* Chapter text overlays */}
                    {CHAPTERS.map((ch, i) => (
                        <div
                            id={`ch${i}`}
                            key={i}
                            className="absolute inset-0 flex flex-col justify-center pointer-events-none"
                            style={{ opacity: 0 }}
                        >
                            <div
                                className={`px-10 md:px-20 max-w-[520px] ${ch.align === "right"
                                        ? "ml-auto text-right"
                                        : ch.align === "center"
                                            ? "mx-auto text-center"
                                            : ""
                                    }`}
                            >
                                <p className="font-mono text-[8px] tracking-[0.55em] uppercase text-white/30 mb-5">
                                    {ch.num} — {ch.label}
                                </p>
                                <h2
                                    className="text-4xl md:text-6xl xl:text-[5.5rem] font-black leading-[0.9] tracking-[-0.03em] whitespace-pre-line mb-5"
                                    style={{
                                        textShadow:
                                            "0 0 80px rgba(0,0,0,0.95), 0 0 30px rgba(0,0,0,0.9)",
                                    }}
                                >
                                    {ch.headline}
                                </h2>
                                <p
                                    className="font-mono text-[11px] text-white/40 leading-loose whitespace-pre-line"
                                    style={{ textShadow: "0 0 24px rgba(0,0,0,1)" }}
                                >
                                    {ch.body}
                                </p>
                            </div>
                        </div>
                    ))}

                    {/* Scroll progress pill */}
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 h-24 w-px bg-white/10 overflow-hidden">
                        <div
                            id="prg"
                            className="w-full bg-white/50"
                            style={{ height: "0%" }}
                        />
                    </div>

                    {/* Chapter indicator dots */}
                    <div className="absolute right-[13px] top-1/2 -translate-y-1/2 mt-14 flex flex-col gap-[7px]">
                        {CHAPTERS.map((_, i) => (
                            <div
                                key={i}
                                className="w-[3px] h-[3px] rounded-full bg-white/20"
                            />
                        ))}
                    </div>

                    {/* Live badge */}
                    <div className="absolute top-5 left-1/2 -translate-x-1/2">
                        <span className="font-mono text-[7px] tracking-[0.5em] uppercase text-white/20 border border-white/10 px-3 py-1 rounded-full">
                            LIVE
                        </span>
                    </div>

            </div>

            {/* ── OUTRO ────────────────────────────────────────── */}
            <section className="outro h-screen flex flex-col items-center justify-center relative overflow-hidden bg-black">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_65%)]" />

                <div className="relative z-10 text-center px-8 flex flex-col items-center">
                    <p
                        data-outro
                        className="font-mono text-[8px] tracking-[0.65em] uppercase text-white/20 mb-12"
                    >
                        The edge belongs to the prepared
                    </p>

                    <h2
                        data-outro
                        className="font-black leading-none tracking-[-0.05em] uppercase mb-10"
                        style={{ fontSize: "18vw" }}
                    >
                        ALPHA
                    </h2>

                    <div data-outro className="flex gap-3">
                        <button className="px-9 py-3 bg-white text-black font-semibold text-[8px] tracking-[0.35em] uppercase hover:bg-white/90 transition-colors">
                            Start Trading
                        </button>
                        <button className="px-9 py-3 border border-white/15 text-[8px] tracking-[0.35em] uppercase text-white/35 hover:border-white/30 hover:text-white/60 transition-all">
                            Learn More
                        </button>
                    </div>
                </div>

                <div
                    data-outro
                    className="absolute bottom-6 left-10 right-10 md:left-20 md:right-20 flex justify-between font-mono text-[7px] tracking-[0.35em] uppercase text-white/10"
                >
                    <span>© 2025 Apex Markets</span>
                    <span>All Rights Reserved</span>
                </div>
            </section>

        </div>
    );
}
