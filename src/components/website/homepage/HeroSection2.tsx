"use client";
import Image from "next/image";
import React from "react";
import PaddingWrapper from "@/components/layout/PaddingWrapper";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
// import { gsap } from "gsap";
import AnimatedTextLine from "@/components/animation/AnimatedTextLine";
import TextAnimation from "@/components/animation/TextAnimation";

function HeroSection() {
  const textClass =
    "block overflow-hidden lg:text-[6rem] text-[3.4rem] font-[600] tracking-tight leading-[0.9]";

  return (
    <div>
      <div className="h-[100vh] relative">
        <Navbar />
        <Image src={"/heroimg.png"} alt={""} fill className="object-cover" />

        <PaddingWrapper>
          <div className="absolute top-[10rem] text-white justify-center">
            <div className="justify-center">
              <div className="mb-10 lg:mt-[4rem] max-w-[45rem]">
                {/* <h1 className=" lg:text-[6rem] lg:pb-2  text-[3.4rem] font-[600] tracking-tight leading-[0.9]">
                  Start your study abroad dreams to New Zealand 🇳🇿
                  Your study abroad dreams starts here.
                </h1> */}
                {/* <div className="lg:text-[6rem] text-[3.4rem] font-[600] tracking-tight leading-[0.9] space-y-2">
                  {["Your study", "abroad dreams", "starts here."].map(
                    (line, index) => (
                      <div key={index} className="overflow-hidden">
                        <div
                          ref={(el) => {
                            linesRef.current[index] = el;
                          }}
                          className="inline-block"
                        >
                          <h1>{line}</h1>
                        </div>
                      </div>
                    )
                  )}
                </div> */}
                <TextAnimation delay={0.5}>
                  <h1 className={textClass}>
                    Your study abroad dreams starts here
                  </h1>
                </TextAnimation>
                {/* <h1 className="overflow-hidden">
                  <AnimatedTextLine
                    text="Your study"
                    delay={0}
                    className={textClass}
                  />
                  <AnimatedTextLine
                    text="abroad dreams"
                    delay={0.2}
                    className={textClass}
                  />
                  <AnimatedTextLine
                    text="starts here."
                    delay={0.4}
                    className={textClass}
                  />
                </h1> */}
                <p className="leading-[1.4] mb-10 mt-6 max-w-[32rem] text-white">
                  <AnimatedTextLine
                    text=" We offer seamless international study application support into
                  bachelors, postgraduate diploma, graduate certificates,
                  masters and doctorate programs.
"
                    delay={0.7}
                    duration={1.6}
                    className={""}
                  />
                </p>

                <Link href="https://selar.com/p70255" className="text-sm cursor-pointer">
                  <Button variant="default" size="lg" className="text-white cursor-pointer">
                    Book a Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </PaddingWrapper>
      </div>
    </div>
  );
}

export default HeroSection;
