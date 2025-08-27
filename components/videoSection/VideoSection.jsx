"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function VideoSection() {
  const videoRef = useRef(null);
  useEffect(() => {
    gsap.to(videoRef.current, {
      width: "100%",
      borderRadius: 0,
      scrollTrigger: {
        trigger: "#videoContainer",
        start: "top 50%",
        end: "top 20%",
        scrub: 5,
      },
    });
  });
  return (
    <div id="videoContainer" className="lg:h-screen overflow-hidden flex items-center justify-center relative z-50">
      <video ref={videoRef} className="w-[45%] rounded-4xl" autoPlay loop muted>
        <source src="/vid.mp4" type="video/mp4" autoPlay></source>
      </video>
    </div>
  );
}
