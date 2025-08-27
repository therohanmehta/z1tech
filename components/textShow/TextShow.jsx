"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function TextShow() {
  const wrapperRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
  }, []);
  useEffect(() => {
    const initAboutText = () => {
      const text = new SplitText(".about_text", {
        type: "words, chars",
      });

      gsap.from(text.chars, {
        stagger: 0.3,
        opacity: 0.1,
        scrollTrigger: {
          pinType: "fixed",
          trigger: ".creative",
          start: isMobile ? "top 90%" : "top 60%",
          end: isMobile ? "top 50%" : "top 30%",
          scrub: 5,
          // markers: true,
        },
      });
    };

    initAboutText();
  }, []);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <div ref={wrapperRef} className="creative h-[80vh] lg:h-[150vh]  flex items-center justify-center">
          <h3 className="about_text text-center lg:text-start lg:text-6xl text-balance text-3xl   lg:w-2/5 h-max text-black ">
            Post Labs is rethinking how digital media works for Canadians. Our mission is simple: make journalism profitable, sustainable, and trusted
            – built for Canadians, by Canadians.
          </h3>
        </div>
      </div>
    </div>
  );
}
