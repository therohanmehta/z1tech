"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function InvestorBuilderSection() {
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
    <div className="text-black h-[150vh] grid grid-cols-4 bg-gradient-to-b from-white via-white to-[#EDDD53]">
      <div className="col-span-4 grid grid-cols-4  border-b">
        <div className="h-full col-span-4 lg:col-span-2  flex justify-center  flex-col gap-4 px-10">
          <h3 ref={headingRef} className="text-4xl lg:text-8xl">
            For Investors
          </h3>
          <p ref={textRefs[0]}>
            We’re raising capital to scale fast. If you’re an investor who believes in the future of independent Canadian media, we’d love to speak
            with you.
          </p>
          <a className="text-2xl underline" href="mailto:invest@postlabs.com">
            invest@postlabs.com
          </a>
        </div>
      </div>
      <div className="h-full col-span-4 grid grid-cols-4 ">
        <div className="col-span-2" />
        <div className="h-full col-span-4 lg:col-span-2  border-b flex justify-center  flex-col gap-4 px-10">
          <h3 ref={textRefs[2]} className="text-4xl lg:text-8xl">
            For Builders
          </h3>
          <p ref={textRefs[1]}>
            {`We’re hiring. If you’re passionate about media, technology, and the future of Canada’s digital ecosystem, come build with us. We’re always looking for great people. Check out our jobs page for current opportunities.
  `}
          </p>
          <a className="text-2xl underline" href="mailto:careers@postlabs.com">
            careers@postlabs.com
          </a>
        </div>
      </div>
    </div>
  );
}
