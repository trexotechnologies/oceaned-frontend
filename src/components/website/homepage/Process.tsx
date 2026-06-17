import SectionWrapper from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import ProcessItem from "./ProcessItem";

function Process() {
  return (
    <div className="bg-black">
      <SectionWrapper>
        <div className="md:flex items-end justify-between  my-[5.6rem]">
          <div className="lg:max-w-[38rem] ">
            <h2 className="text-[1.5rem] mb-4 font-medium leading-[1.875rem] tracking-[-3%] text-title lg:text-[3rem] lg:leading-[3.4rem] lg:tracking-[-0.05rem]">
              <span className="text-white">
                We’ve simplified the <br />
              </span>{" "}
              <span className="text-[#BABBBD]">journey to studying abroad</span>
            </h2>
            <p className="text-white">
              We guide you through a clear and proven process—from your first
              consultation to receiving your admission offer. With expert
              support at every stage, getting into your dream school has never
              been easier.
            </p>
            <Link href={"https://selar.com/p70255"}>
              <Button
                data-aos="fade-up"
                data-aos-delay="200"
                className="my-8 cursor-pointer"
                size="lg"
              >
                Get Started
              </Button>
            </Link>
          </div>

          <div>
            <ProcessItem number={"Step 1"} title={"Initial Consultation"} />
            <ProcessItem number={"Step 2"} title={"Program Selection"} />
            <ProcessItem number={"Step 3"} title={"Payment Confirmation"} />
            <ProcessItem number={"Step 4"} title={"Application Submission"} />
            <ProcessItem
              number={"Step 5"}
              title={"Offer of Admission "}
            />
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}

export default Process;
