"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function CardSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [isMobile, setIsMobile] = useState(false);

  const data = [
    { id: 1, icon: "/images/yellow_dot_1.svg", text: "Empowering Creators." },
    { id: 2, icon: "/images/yellow_dot_2.svg", text: "Transforming Publishing." },
    { id: 3, icon: "/images/yellow_dot_3.svg", text: "Reclaiming Canadian Media." },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    if (!isMobile) {
      ScrollTrigger.create({
        trigger: cardsRef.current[0],
        start: "top center",
        end: "bottom center",
        // markers: true,
        onEnter: () => {
          gsap.to(cardsRef.current[0], {
            x: 0,
            rotation: 0,
            duration: 1.2,
            ease: "power2.out",
          });

          gsap.to(cardsRef.current[2], {
            x: 0,
            rotation: 0,
            duration: 1.2,
            ease: "power2.out",
          });
        },
        onLeaveBack: () => {
          gsap.to(cardsRef.current[0], {
            x: "110%",
            rotation: -15,
            duration: 1.2,
            ease: "power2.out",
          });

          gsap.to(cardsRef.current[2], {
            x: "-110%",
            rotation: 15,
            duration: 1.2,
            ease: "power2.out",
          });
        },
      });
    }

    return () => window.removeEventListener("resize", checkMobile);
  }, [isMobile]);

  return (
    <div className="w-screen overflow-scroll relative z-[100]   ">
      <div
        ref={isMobile ? sectionRef : null}
        className={`${
          isMobile ? "flex-row w-max  overflow-scroll gap-4 lg:gap-8 py-16" : "h-[80vh] items-center justify-between"
        } w-[99vw] overflow-hidden flex mx-auto px-10 relative border`}
      >
        {data.map((ele, index) => (
          <div
            key={ele.id}
            ref={(el) => (cardsRef.current[index] = el)}
            className={`${
              isMobile
                ? "w-[60vw] h-[300px]"
                : `w-[30%] h-[80%] ${!isMobile && index === 0 ? "translate-x-[110%] -rotate-15" : index == 2 ? "translate-x-0 rotate-15" : "z-10"}`
            } rounded-4xl overflow-hidden bg-white border transform-gpu`}
          >
            <div className={`h-full w-full flex items-start justify-between flex-col p-10 bg-black`}>
              <Image src={ele.icon} alt="logo" height={200} width={300} className="h-[20%] w-auto" />
              <h4 className="text-lg lg:text-4xl w-1/2">{ele.text}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
