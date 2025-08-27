"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function VideoChangeSection() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const videos = ["/videos/sales.mp4", "/vid.mp4", "/videos/career.mp4"];
  const listRef = useRef(null);
  const videoRefs = useRef([]);

  useEffect(() => {
    const listItems = Array.from(listRef.current.children).reverse();

    listItems.forEach((item, index) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 50%",
        // markers: true,
        scrub: true,
        onEnter: () => {
          setCurrentVideoIndex(index);
          gsap.to(videoRefs.current[index], {
            opacity: 1,
            duration: 0.5,
          });
          // Fade out other videos
          videoRefs.current.forEach((videoRef, i) => {
            if (i !== index) {
              gsap.to(videoRef, {
                opacity: 0,
                duration: 0.5,
              });
            }
          });
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div>
      <div className="relative">
        <div className="sticky top-0 left-0 w-full h-screen">
          {videos.map((src, index) => (
            <video
              key={src}
              ref={(el) => (videoRefs.current[index] = el)}
              className={`w-full h-screen object-cover absolute top-0`}
              autoPlay
              loop
              muted
              playsInline
              style={{ opacity: index === 0 ? 1 : 0 }}
            >
              <source src={src} type="video/mp4" />
            </video>
          ))}
        </div>
        <div className="relative z-50">
          <div className="container mx-auto grid grid-cols-8 gap-4">
            <div className="sticky top-0 h-screen flex items-center col-span-2">
              <h4 className="text-4xl  p-4">Build with</h4>
            </div>
            <div className="col-start-2 col-span-3">
              <ul ref={listRef} className="min-h-[150vh]  flex flex-col justify-center gap-8 p-4 mt-[20vh]">
                <li className="text-4xl">Demo Video</li>
                <li className="text-4xl">Career Video</li>
                <li className="text-4xl">Sales Video</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
