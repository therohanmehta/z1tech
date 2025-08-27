"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);
export default function HeroSection() {
  const gradientRef = useRef(null);

  useEffect(() => {
    const moveGradient = (e) => {
      const { clientX, clientY } = e;

      console.log({ clientX, clientY });
      const xPos = (clientX / window.innerWidth - 0.5) * 100;
      const yPos = (clientY / window.innerHeight - 0.5) * 100;

      gsap.to(gradientRef.current, {
        transform: `translate(${xPos}%, ${yPos}%)`,
        duration: 1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", moveGradient);

    return () => {
      window.removeEventListener("mousemove", moveGradient);
    };
  }, []);

  return (
    <div className="h-[60vh] lg:h-[100vh] py-10 overflow-hidden flex flex-col lg:grid grid-cols-4 px-10 relative">
      <div className=" lg:col-span-3 relative z-10 h-[80%] text-5xl lg:text-9xl lg:text-balance flex items-end text-black">
        The Future of News Starts Here
      </div>
      <div className="flex items-end justify-start lg:justify-center h-auto  mt-10 lg:mt-0 lg:h-[80%] relative z-10">
        <Image src={"/images/arrow_down.svg"} alt="arrow" height={300} width={300} className="lg:w-1/2 w-[100px] animate-bounce" />
      </div>{" "}
      <Image
        ref={gradientRef}
        src={"/images/yellow_gradient.svg"}
        alt="arrow"
        height={300}
        width={300}
        className="w-3/4 col-span-4 h-auto absolute right-1/4 bottom-0  z-0 transform-gpu"
      />
    </div>
  );
}
