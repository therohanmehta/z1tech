"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(SplitText, ScrollTrigger);
import HiringNavbar from "@/components/hiringNav/HiringNav";
import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/heroSection/HeroSection";
import CardSection from "@/components/cardSection/CardSection";
import TextShow from "@/components/textShow/TextShow";
import VideoSection from "@/components/videoSection/VideoSection";
import BuildingSection from "@/components/buildinSection/BuildingSection";
import VideoChangeSection from "@/components/videChangeSection/VideoChangeSection";
import InvestorBuilderSection from "@/components/investorBuilderSection/InvestorBuilderSection";
import Footer from "@/components/footer/Footer";
import GridLines from "@/components/gridLines/GridLines";
function PostLabs() {
  return (
    <div className="w-full  relative bg-white">
      <div className="relative bg-white z-[50]">
        {" "}
        <HiringNavbar />
        <Navbar />
        <HeroSection />
        <CardSection />
        <TextShow />
        <VideoSection />
        <BuildingSection />
        <VideoChangeSection />
        <InvestorBuilderSection />
        <GridLines/>
      </div>
      <Footer />
    </div>
  );
}

export default PostLabs;

// function InvestorBuilderSection() {
//   const headingRef = useRef(null);
//   const textRefs = [useRef(null), useRef(null), useRef(null)];
//   const splitRefs = useRef({
//     heading: null,
//     texts: [null, null, null],
//   });

//   useEffect(() => {
//     // Initialize all SplitText instances
//     splitRefs.current.heading = new SplitText(headingRef.current, {
//       type: "chars",
//       wordsClass: "char",
//     });

//     textRefs.forEach((ref, index) => {
//       splitRefs.current.texts[index] = new SplitText(ref.current, {
//         type: "chars",
//         wordsClass: "char",
//       });
//     });

//     // Common animation configuration
//     const animConfig = {
//       y: 50,
//       opacity: 0,
//       rotationX: -20,
//       transformOrigin: "0% 50% -50",
//       duration: 2,
//       ease: "power4.out",
//       stagger: {
//         amount: 0.3,
//         from: "start",
//       },
//     };

//     // Create animations for heading and all texts
//     const animations = [
//       gsap.from(splitRefs.current.heading.chars, {
//         ...animConfig,
//         scrollTrigger: {
//           trigger: headingRef.current,
//           start: "top 60%",
//           toggleActions: "play none none reverse",
//         },
//       }),
//       ...textRefs.map((ref, index) =>
//         gsap.from(splitRefs.current.texts[index].chars, {
//           ...animConfig,
//           scrollTrigger: {
//             trigger: ref.current,
//             start: "top 60%",
//             toggleActions: "play none none reverse",
//           },
//         })
//       ),
//     ];

//     // Cleanup function
//     return () => {
//       // Revert all split text instances
//       splitRefs.current.heading?.revert();
//       splitRefs.current.texts.forEach((split) => split?.revert());

//       // Kill all scroll triggers
//       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//     };
//   }, []);
//   return (
//     <div className="text-black h-[150vh] grid grid-cols-4 bg-gradient-to-b from-white via-white to-[#EDDD53]">
//       <div className="col-span-4 grid grid-cols-4  border-b">
//         <div className="h-full col-span-2  flex justify-center  flex-col gap-4 px-10">
//           <h3 ref={headingRef} className="text-8xl">
//             For Investors
//           </h3>
//           <p ref={textRefs[0]}>
//             We’re raising capital to scale fast. If you’re an investor who believes in the future of independent Canadian media, we’d love to speak
//             with you.
//           </p>
//           <a className="text-2xl underline" href="mailto:invest@postlabs.com">
//             invest@postlabs.com
//           </a>
//         </div>
//       </div>
//       <div className="h-full col-span-4 grid grid-cols-4 ">
//         <div className="col-span-2" />
//         <div className="h-full col-span-2  border-b flex justify-center  flex-col gap-4 px-10">
//           <h3 ref={textRefs[2]} className="text-8xl">
//             For Builders
//           </h3>
//           <p ref={textRefs[1]}>
//             {`We’re hiring. If you’re passionate about media, technology, and the future of Canada’s digital ecosystem, come build with us. We’re always looking for great people. Check out our jobs page for current opportunities.
// `}
//           </p>
//           <a className="text-2xl underline" href="mailto:careers@postlabs.com">
//             careers@postlabs.com
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

// function VideoChangeSection() {
//   const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
//   const videos = ["/videos/sales.mp4", "/vid.mp4", "/videos/career.mp4"];
//   const listRef = useRef(null);
//   const videoRefs = useRef([]);

//   useEffect(() => {
//     const listItems = Array.from(listRef.current.children).reverse();

//     listItems.forEach((item, index) => {
//       ScrollTrigger.create({
//         trigger: item,
//         start: "top 50%",
//         // markers: true,
//         scrub: true,
//         onEnter: () => {
//           setCurrentVideoIndex(index);
//           gsap.to(videoRefs.current[index], {
//             opacity: 1,
//             duration: 0.5,
//           });
//           // Fade out other videos
//           videoRefs.current.forEach((videoRef, i) => {
//             if (i !== index) {
//               gsap.to(videoRef, {
//                 opacity: 0,
//                 duration: 0.5,
//               });
//             }
//           });
//         },
//       });
//     });

//     return () => {
//       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//     };
//   }, []);

//   return (
//     <div>
//       <div className="relative">
//         <div className="sticky top-0 left-0 w-full h-screen">
//           {videos.map((src, index) => (
//             <video
//               key={src}
//               ref={(el) => (videoRefs.current[index] = el)}
//               className={`w-full h-screen object-cover absolute top-0`}
//               autoPlay
//               loop
//               muted
//               playsInline
//               style={{ opacity: index === 0 ? 1 : 0 }}
//             >
//               <source src={src} type="video/mp4" />
//             </video>
//           ))}
//         </div>
//         <div className="relative z-50">
//           <div className="container mx-auto grid grid-cols-8 gap-4">
//             <div className="sticky top-0 h-screen flex items-center col-span-2">
//               <h4 className="text-4xl  p-4">Build with</h4>
//             </div>
//             <div className="col-start-2 col-span-3">
//               <ul ref={listRef} className="min-h-[150vh]  flex flex-col justify-center gap-8 p-4 mt-[20vh]">
//                 <li className="text-4xl">Demo Video</li>
//                 <li className="text-4xl">Career Video</li>
//                 <li className="text-4xl">Sales Video</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function BuildingSection() {
//   const headingRef = useRef(null);
//   const textRefs = [useRef(null), useRef(null), useRef(null)];
//   const splitRefs = useRef({
//     heading: null,
//     texts: [null, null, null],
//   });

//   useEffect(() => {
//     // Initialize all SplitText instances
//     splitRefs.current.heading = new SplitText(headingRef.current, {
//       type: "chars",
//       wordsClass: "char",
//     });

//     textRefs.forEach((ref, index) => {
//       splitRefs.current.texts[index] = new SplitText(ref.current, {
//         type: "chars",
//         wordsClass: "char",
//       });
//     });

//     // Common animation configuration
//     const animConfig = {
//       y: 50,
//       opacity: 0,
//       rotationX: -20,
//       transformOrigin: "0% 50% -50",
//       duration: 2,
//       ease: "power4.out",
//       stagger: {
//         amount: 0.3,
//         from: "start",
//       },
//     };

//     // Create animations for heading and all texts
//     const animations = [
//       gsap.from(splitRefs.current.heading.chars, {
//         ...animConfig,
//         scrollTrigger: {
//           trigger: headingRef.current,
//           start: "top 60%",
//           toggleActions: "play none none reverse",
//         },
//       }),
//       ...textRefs.map((ref, index) =>
//         gsap.from(splitRefs.current.texts[index].chars, {
//           ...animConfig,
//           scrollTrigger: {
//             trigger: ref.current,
//             start: "top 60%",
//             toggleActions: "play none none reverse",
//           },
//         })
//       ),
//     ];

//     // Cleanup function
//     return () => {
//       // Revert all split text instances
//       splitRefs.current.heading?.revert();
//       splitRefs.current.texts.forEach((split) => split?.revert());

//       // Kill all scroll triggers
//       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//     };
//   }, []);

//   return (
//     <div className="h- relative z-50 py-30 grid grid-cols-4">
//       <h2 ref={headingRef} className="text-9xl h-max py-20 px-10 w-full text-black col-span-2">
//         {`What We're Building`}
//       </h2>
//       <div className="col-span-4 border-b h-1 pt-20" />

//       <div className="col-span-4 grid grid-cols-4 h-screen place-items-center">
//         <div />
//         <div className="col-span-2 h-max text-4xl relative">
//           <Image src="/images/dot_transparent_1.svg" alt="arrow" height={300} width={300} className="h-[120px] absolute -left-[20%] -top-5 z-0" />
//           <p ref={textRefs[0]} className="relative z-10 text-black">
//             Post Labs is building a homegrown platform designed for Canadians and the future of Canadian media.
//           </p>
//         </div>
//       </div>

//       <div className="col-span-4 grid grid-cols-4 h-screen place-items-center">
//         <div />
//         <div />
//         <div className="col-span-2 h-max text-4xl relative">
//           <Image src="/images/dot_transparent_2.svg" alt="arrow" height={300} width={300} className="h-[120px] absolute -left-[20%] -top-5 z-0" />
//           <p ref={textRefs[1]} className="relative z-10 text-black w-[70%]">
//             At its core is PostOS, our made-in-Canada publishing engine that connects local voices, communities, and trusted journalism in one
//             seamless digital experience.
//           </p>
//         </div>
//       </div>

//       <div className="col-span-4 grid grid-cols-4 h-screen place-items-center">
//         <div />
//         <div className="col-span-2 h-max text-4xl relative">
//           <Image src="/images/dot_transparent_3.svg" alt="arrow" height={300} width={300} className="h-[120px] absolute -left-[20%] -top-5 z-0" />
//           <p ref={textRefs[2]} className="relative z-10 text-black">
//             {` Built by Canadians, for Canadians, PostOS is more than just technology — it's a way to bring our stories home.`}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function VideoSection() {
//   const videoRef = useRef(null);
//   useEffect(() => {
//     gsap.to(videoRef.current, {
//       width: "100%",
//       borderRadius: 0,
//       scrollTrigger: {
//         trigger: "#videoContainer",
//         start: "top 50%",
//         end: "top 20%",
//         scrub: 5,
//       },
//     });
//   });
//   return (
//     <div id="videoContainer" className="h-screen overflow-hidden flex items-center justify-center relative z-50">
//       <video ref={videoRef} className="w-[45%] rounded-4xl" autoPlay loop muted>
//         <source src="/vid.mp4" type="video/mp4" autoPlay></source>
//       </video>
//     </div>
//   );
// }

// function HeroSection() {
//   const gradientRef = useRef(null);

//   useEffect(() => {
//     const moveGradient = (e) => {
//       const { clientX, clientY } = e;

//       console.log({ clientX, clientY });
//       const xPos = (clientX / window.innerWidth - 0.5) * 100;
//       const yPos = (clientY / window.innerHeight - 0.5) * 100;

//       gsap.to(gradientRef.current, {
//         transform: `translate(${xPos}%, ${yPos}%)`,
//         duration: 1,
//         ease: "power2.out",
//       });
//     };

//     window.addEventListener("mousemove", moveGradient);

//     return () => {
//       window.removeEventListener("mousemove", moveGradient);
//     };
//   }, []);

//   return (
//     <div className="h-[100vh] my-10 overflow-hidden grid grid-cols-4 px-10 relative">
//       <div className="col-span-3 relative z-10 h-[80%] text-9xl text-balance flex items-end text-black">The Future of News Starts Here</div>
//       <div className="flex items-end justify-center h-[80%] relative z-10">
//         <Image src={"/images/arrow_down.svg"} alt="arrow" height={300} width={300} className="w-1/2 animate-bounce" />
//       </div>{" "}
//       <Image
//         ref={gradientRef}
//         src={"/images/yellow_gradient.svg"}
//         alt="arrow"
//         height={300}
//         width={300}
//         className="w-1/4 col-span-4 h-auto absolute  border border-red-400 z-0 transform-gpu"
//       />
//     </div>
//   );
// }
// function HiringNavbar() {
//   return (
//     <div className="text-white bg-black text-center relative z-50 py-3 text-md">
//       Help shape the future of digital journalism — we’re hiring! <GridLines />
//     </div>
//   );
// }
// function Navbar() {
//   return (
//     <div className="h-[80px] border-b opacity-100  top-0 left-0 z-40  grid grid-cols-2 px-10 ">
//       <div className="h-full flex items-center">
//         <Image src={"/images/logo.svg"} alt="logo" height={200} width={300} className="h-[30%] w-auto " />
//       </div>

//       <div className="flex items-center justify-end">
//         <p className="w-3/4 text-balance  text-end text-black">
//           We’re building the backbone of Canadian digital media — a next-gen platform that gives creators the tools to thrive.
//         </p>
//       </div>
//     </div>
//   );
// }
// function GridLines() {
//   return (
//     <div className="w-full  grid grid-cols-4 h-full fixed left-0 top-0 z-10">
//       <div className="h-full border-e opacity-20 border-gray-400"></div>
//       <div className="h-full border-e opacity-20 border-gray-400"></div>
//       <div className="h-full border-e opacity-20 border-gray-400"></div>
//     </div>
//   );
// }

// function CardSection() {
//   const sectionRef = useRef(null);
//   const cardsRef = useRef([]);
//   const data = [
//     { id: 1, icon: "/images/yellow_dot_1.svg", text: "Empowering Creators." },
//     { id: 2, icon: "/images/yellow_dot_2.svg", text: "Transforming Publishing." },
//     { id: 3, icon: "/images/yellow_dot_3.svg", text: "Reclaiming Canadian Media." },
//   ];
//   useEffect(() => {
//     // Create scroll trigger animation for cards
//     ScrollTrigger.create({
//       trigger: sectionRef.current,
//       start: "top center",
//       end: "bottom center",
//       onEnter: () => {
//         gsap.to(cardsRef.current[0], {
//           x: 0,
//           rotation: 0,
//           duration: 1.2,
//           ease: "power2.out",
//         });

//         gsap.to(cardsRef.current[2], {
//           x: 0,
//           rotation: 0,
//           duration: 1.2,
//           ease: "power2.out",
//         });
//       },
//       onLeaveBack: () => {
//         gsap.to(cardsRef.current[0], {
//           x: "110%",
//           rotation: -15,
//           duration: 1.2,
//           ease: "power2.out",
//         });

//         gsap.to(cardsRef.current[2], {
//           x: "-110%",
//           rotation: 15,
//           duration: 1.2,
//           ease: "power2.out",
//         });
//       },
//     });
//   }, []);

//   return (
//     <div ref={sectionRef} className="h-[80vh] w-[99vw] overflow-hidden  flex items-center justify-between mx-auto px-10 relative border ">
//       {data.map((ele, index) => (
//         <div
//           key={ele.id}
//           ref={(el) => (cardsRef.current[index] = el)}
//           className={`w-[30%] h-[80%] rounded-4xl overflow-hidden bg-white border transform-gpu  ${
//             index === 0 ? "translate-x-[110%] -rotate-15" : index == 2 ? "translate-x-[-110%] rotate-15" : "z-10"
//           }`}
//         >
//           <div className={`h-full w-full flex items-start justify-between flex-col p-10 bg-black`}>
//             <Image src={ele.icon} alt="logo" height={200} width={300} className="h-[20%] w-auto " />
//             <h4 className="text-4xl w-1/2">{ele.text}</h4>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function Footer() {
//   const footerRef = useRef(null);
//   const marqueeRef = useRef(null);
//   const animationRef = useRef(null);

//   useEffect(() => {
//     animationRef.current = gsap.to(marqueeRef.current, {
//       xPercent: -50,
//       repeat: -1,
//       duration: 20,
//       ease: "linear",
//     });

//     const handleMouseEnter = () => {
//       if (animationRef.current) {
//         animationRef.current.pause();
//       }
//     };

//     const handleMouseLeave = () => {
//       if (animationRef.current) {
//         animationRef.current.play();
//       }
//     };

//     const marqueeElement = marqueeRef.current;
//     marqueeElement.addEventListener("mouseenter", handleMouseEnter);
//     marqueeElement.addEventListener("mouseleave", handleMouseLeave);

//     return () => {
//       if (animationRef.current) {
//         animationRef.current.kill();
//       }
//       marqueeElement.removeEventListener("mouseenter", handleMouseEnter);
//       marqueeElement.removeEventListener("mouseleave", handleMouseLeave);
//     };
//   }, []);

//   return (
//     <div className="h-screen">
//       <div ref={footerRef} className="fixed  top-0 left-0 z-40 w-full h-[100vh] py-12 bg-black text-9xl text-white">
//         <div className="overflow-hidden whitespace-nowrap">
//           <div ref={marqueeRef} className="inline-block whitespace-nowrap cursor-pointer">
//             Ready to Build the Future of Canadian Media? Ready to Build the Future of Canadian Media?&nbsp; Ready to Build the Future of Canadian
//             Media? Ready to Build the Future of Canadian Media?&nbsp;
//           </div>
//         </div>
//         <div className="h-[10%]" />
//         <div className="grid grid-cols-4 h-[70%]">
//           <div className="col-span-2 h-full">
//             <Image src={"/images/logo_white.svg"} alt="logo" height={200} width={300} className="h-[30px] w-auto mt-4" />
//           </div>
//           <div className="col-span-2">
//             <ul className="!text-lg underline">
//               <li>About</li>
//               <li>Contact</li>
//               <li>Privacy Policy</li>
//               <li>Cookie Policy</li>
//             </ul>

//             <div>
//               <h4 className="text-2xl">Sign Up for Our Newsletter</h4>
//               <div className="border-b-2 w-max">
//                 <input type="text" placeholder="Email" className="text-2xl placeholder:text-white" />
//                 <button>
//                   <Image src={"/images/right_arrow.svg"} alt="arrow" height={100} width={100} className="h-8 w-8" />
//                 </button>
//               </div>{" "}
//             </div>
//           </div>
//         </div>
//         <div className="h-10 text-sm flex items-center justify-between px-10 border-t border-gray-500/50">
//           <p>© 2025 Post Labs, Inc. All rights reserved.</p>
//           <p>
//             Designed by <span className="underline">HRVST.</span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function TextShow() {
//   const wrapperRef = useRef(null);

//   useEffect(() => {
//     const initAboutText = () => {
//       const text = new SplitText(".about_text", {
//         type: "words, chars",
//       });

//       gsap.from(text.chars, {
//         stagger: 0.3,
//         opacity: 0.1,
//         scrollTrigger: {
//           pinType: "fixed",
//           trigger: ".creative",
//           start: "top 40%",
//           end: "bottom bottom",
//           scrub: 5,
//         },
//       });
//     };

//     initAboutText();
//   }, []);

//   return (
//     <div id="smooth-wrapper">
//       <div id="smooth-content">
//         <div ref={wrapperRef} className="creative h-[150vh] flex items-center justify-center">
//           <h3 className="about_text text-6xl text-balance   w-2/5 h-max text-black ">
//             Post Labs is rethinking how digital media works for Canadians. Our mission is simple: make journalism profitable, sustainable, and trusted
//             – built for Canadians, by Canadians.
//           </h3>
//         </div>
//       </div>
//     </div>
//   );
// }
