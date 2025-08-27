    "use client";
    import { useEffect, useRef } from "react";
    import { gsap } from "gsap";
    import { ScrollTrigger } from "gsap/ScrollTrigger";
    import { SplitText } from "gsap/SplitText";

    function Rohan() {
      const wrapperRef = useRef(null);

      useEffect(() => {
        gsap.registerPlugin(ScrollTrigger, SplitText);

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
              start: "top 30%",
              end: "bottom bottom",
              scrub: 1,
            },
          });
        };

        initAboutText();
      }, []);

      return (
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <div className="h-screen"></div>
            <div
              ref={wrapperRef}
              className="creative"
              style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "2rem",
              }}
            >
              <h3 className="about_text text-4xl border">
                First Lorem ipsum dolor sit amet, consectetur adipisicing elit. Second Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              </h3>
            </div>
            <div className="h-screen"></div>
          </div>
        </div>
      );
    }

    export default Rohan;