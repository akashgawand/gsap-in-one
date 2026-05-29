"use client"
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const words = "Learning gsap from scratch".split(" ");

const Hero = () => {

    const headingRef = useRef(null)

    useGSAP(() => {
        gsap.from(headingRef.current.children, {
            y: -20,
            opacity: 0,
            duration: 0.6,
            ease: "none",
            stagger: 0.2,
        })
    })

    return (
        <div className="h-screen overflow-hidden relative w-screen flex items-center justify-center  ">

  
            <div className="absolute -top-40 -left-40 w-[500px] h-[500px]
  bg-gradient-to-br from-fuchsia-500 via-purple-600 to-violet-700
  opacity-30 blur-[120px] rounded-full">
            </div>

           
            <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px]
  bg-gradient-to-br from-violet-700 via-purple-600 to-fuchsia-500
  opacity-30 blur-[120px] rounded-full">
            </div>
            <h1 ref={headingRef} className="text-4xl font-bold uppercase flex gap-3">
                {words.map((word, i) => (
                    <span key={i}>{word}</span>
                ))}
            </h1>
        </div>
    )
}

export default Hero
