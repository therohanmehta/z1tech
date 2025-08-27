"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);
  const marqueeRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    animationRef.current = gsap.to(marqueeRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 20,
      ease: "linear",
    });

    const handleMouseEnter = () => {
      if (animationRef.current) {
        animationRef.current.pause();
      }
    };

    const handleMouseLeave = () => {
      if (animationRef.current) {
        animationRef.current.play();
      }
    };

    const marqueeElement = marqueeRef.current;
    marqueeElement.addEventListener("mouseenter", handleMouseEnter);
    marqueeElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
      }
      marqueeElement.removeEventListener("mouseenter", handleMouseEnter);
      marqueeElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="h-screen">
      <div ref={footerRef} className="fixed  top-0 left-0 z-40 w-full h-[100vh] py-12 bg-black text-6xl lg:text-9xl text-white">
        <div className="overflow-hidden whitespace-nowrap">
          <div ref={marqueeRef} className="inline-block whitespace-nowrap cursor-pointer">
            Ready to Build the Future of Canadian Media? Ready to Build the Future of Canadian Media?&nbsp; Ready to Build the Future of Canadian
            Media? Ready to Build the Future of Canadian Media?&nbsp;
          </div>
        </div>
        <div className="h-[10%]" />
        <div className="grid grid-cols-4 h-[70%] px-10 ">
          <div className="col-span-4 lg:col-span-2 h-full">
            <Image src={"/images/logo_white.svg"} alt="logo" height={200} width={300} className="h-[30px] w-auto mt-4" />
          </div>
          <div className="col-span-2">
            <ul className="!text-lg underline">
              <li>About</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
            </ul>

            <div>
              <h4 className="text-2xl">Sign Up for Our Newsletter</h4>
              <div className="border-b-2 w-max">
                <input type="text" placeholder="Email" className="text-2xl placeholder:text-white" />
                <button>
                  <Image src={"/images/right_arrow.svg"} alt="arrow" height={100} width={100} className="h-8 w-8" />
                </button>
              </div>{" "}
            </div>
          </div>
        </div>
        <div className="h-10 text-sm flex items-center justify-between px-10 border-t border-gray-500/50">
          <p>© 2025 Post Labs, Inc. All rights reserved.</p>
          <p>
            Designed by <span className="underline">HRVST.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
