"use client"; // if you're using Next.js 13+ with App Router

import React from "react";
import Image from "next/image";
import SectionWrapper from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function FreeConsultation() {
  return (
    <div className="relative w-screen h-screen">
      <Image
        src="/booking.png"
        alt="Booking background"
        fill
        className="object-cover"
        priority
      />

      <div className="w-full absolute top-0 text-white">
        <SectionWrapper>
          <div className="flex justify-center">
            <div className="m-auto w-full text-center md:max-w-sm lg:max-w-[60rem]  mt-[6rem]">
              <h2
                data-aos="fade-up"
                data-aos-delay="200"
                className="text-[3rem] font-bold md:font-medium leading-[3rem] tracking-[-3%] text-title lg:text-[4.6rem] lg:leading-[5rem] lg:tracking-[-0.05rem]"
              >
                Book a 30mins Consultation with us today!
              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="350"
                className="m-auto mt-2 w-full max-w-[25rem] lg:max-w-[38rem]  text-sm tracking-[-2%] text-body lg:text-base"
              >
                We offer document reviews and evaluations to our applicants
                to ensure they are adequately ready
              </p>
              <Link
              className="cursor-pointer"
                href={
                  "https://selar.com/p70255"
                }
              >
                <Button className="my-8 bg-white text-black cursor-pointer" size="lg">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </div>
  );
}

export default FreeConsultation;
