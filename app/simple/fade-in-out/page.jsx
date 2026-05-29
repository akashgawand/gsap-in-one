"use client"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'



const FadeInOut = () => {

    const containerRef = useRef(null)

    useGSAP(() => {

        gsap.from(".text-reveal", {
            duration: 1,
            yPercent: 50,
            opacity: 0,
            stagger: 0.2
        })
    }, { scope: containerRef })


    return (
        <div ref={containerRef} className="bg-black overflow-hidden text-white flex flex-col items-center justify-center h-screen">
            <h1 className="text-[15rem] text-reveal leading-none font-bold">
                AKASH
            </h1>
            <h1 className="text-[15rem] text-reveal leading-none font-bold">
                GAWAND
            </h1>
        </div>
    )
}

export default FadeInOut