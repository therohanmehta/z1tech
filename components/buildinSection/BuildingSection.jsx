"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function BuildingSection() {
  const headingRef = useRef(null);
  const textRefs = [useRef(null), useRef(null), useRef(null)];
  const splitRefs = useRef({
    heading: null,
    texts: [null, null, null],
  });

  useEffect(() => {
    // Initialize all SplitText instances
    splitRefs.current.heading = new SplitText(headingRef.current, {
      type: "chars",
      wordsClass: "char",
    });

    textRefs.forEach((ref, index) => {
      splitRefs.current.texts[index] = new SplitText(ref.current, {
        type: "chars",
        wordsClass: "char",
      });
    });

    // Common animation configuration
    const animConfig = {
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
    };

    // Create animations for heading and all texts
    const animations = [
      gsap.from(splitRefs.current.heading.chars, {
        ...animConfig,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 60%",
          end: "top 60%",
          toggleActions: "play none none reverse",
        },
      }),
      ...textRefs.map((ref, index) =>
        gsap.from(splitRefs.current.texts[index].chars, {
          ...animConfig,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 60%",
            end: "top 60%",
            toggleActions: "play none none reverse",
          },
        })
      ),
    ];

    // Cleanup function
    return () => {
      // Revert all split text instances
      splitRefs.current.heading?.revert();
      splitRefs.current.texts.forEach((split) => split?.revert());

      // Kill all scroll triggers
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="h- relative z-50 py-30 grid grid-cols-4">
      <h2 ref={headingRef} className="text-4xl lg:text-9xl h-max py-20 px-10 w-full text-black col-span-3 lg:col-span-2 word-break">
        {`What We're Building`}
      </h2>
      <div className="col-span-4 border-b h-1 pt-20" />

      <div className="col-span-4 grid grid-cols-4 h-screen place-items-center">
        <div />
        <div className="col-span-4 lg:col-span-2 h-max text-4xl relative ">
          <Image src="/images/dot_transparent_1.svg" alt="arrow" height={300} width={300} className="h-[120px] absolute -left-[20%] -top-5 z-0" />
          <p ref={textRefs[0]} className="relative z-10 text-black">
            Post Labs is building a homegrown platform designed for Canadians and the future of Canadian media.
          </p>
        </div>
      </div>

      <div className="col-span-4 grid grid-cols-4 h-screen place-items-center">
        <div />
        <div />
        <div className="col-span-4 ps-10 lg:ps-0 lg:col-span-2 h-max text-4xl relative">
          <Image src="/images/dot_transparent_2.svg" alt="arrow" height={300} width={300} className="h-[120px] absolute -left-[20%] -top-5 z-0" />
          <p ref={textRefs[1]} className="relative z-10 text-black w-[80%] lg:w-[70%]">
            At its core is PostOS, our made-in-Canada publishing engine that connects local voices, communities, and trusted journalism in one
            seamless digital experience.
          </p>
        </div>
      </div>

      <div className="col-span-4 grid grid-cols-4 h-screen place-items-center">
        <div />
        <div className="col-span-3 lg:col-span-2 h-max text-4xl relative">
          <Image
            src="/images/dot_transparent_3.svg"
            alt="arrow"
            height={300}
            width={300}
            className="h-[120px] absolute -left-[40%] lg:-left-[20%] -top-5 z-0"
          />
          <p ref={textRefs[2]} className="relative z-10 text-black">
            {` Built by Canadians, for Canadians, PostOS is more than just technology — it's a way to bring our stories home.`}
          </p>
        </div>
      </div>
    </div>
  );
}
