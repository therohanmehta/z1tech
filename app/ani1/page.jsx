"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

function Test() {
  const textRef = useRef(null);
  const splitRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Create new SplitText instance
    splitRef.current = new SplitText(textRef.current, {
      type: "chars",
      wordsClass: "char",
    });

    // Create the animation
    const animation = gsap.from(splitRef.current.chars, {
      y: 50,
      opacity: 0,
      rotationX: -20,
      transformOrigin: "0% 50% -50",
      duration: 2,
      ease: "power4.out",
      stagger: {
        amount: 0.3,
        from: "start",
      },
      paused: true, // Start paused
    });

    // Create ScrollTrigger
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 20%", // Triggers when element's top hits 80% of viewport height
      end: "top 20%",
      onEnter: () => animation.play(),
      //   once: true, // Only trigger once
      // markers: true,
    });

    return () => {
      if (splitRef.current) {
        splitRef.current.revert();
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="mx-auto px-4">
      <div className="h-screen border border-red-400"></div>
      <div ref={containerRef} className="flex flex-col items-center gap-8 min-h-screen justify-center">
        <div ref={textRef} className="text-3xl text-center max-w-2xl">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Saepe, quisquam in. Pariatur ab accusamus nihil modi expedita vero ea voluptatum.
        </div>
      </div>
      <div className="h-screen border border-red-400"></div>
    </div>
  );
}

export default Test;
