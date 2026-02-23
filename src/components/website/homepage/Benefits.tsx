import SectionWrapper from "@/components/shared/SectionWrapper";
import React from "react";
import BenefitItem from "./BenefitItem";
import Image from "next/image";
import BenefitImage from "@/assets/sec1img.png";
import TextAnimation from "@/components/animation/TextAnimation";

function Benefits() {
  return (
    <div className="mb-20">
      <SectionWrapper className="relative bg-fade-primary pb-10 pt-12 md:pt-1">
        <div className="w-full flex flex-col-reverse md:flex-row justify-between gap-[4rem] items-end">
          {/* ---------- */}
          <div className="w-[22rem]  md:w-[48rem] ">
            <Image src={BenefitImage} alt={""} className=" !p-0" />
          </div>

          <div className=" ">
            <div className="lg:max-w-[48rem] ">
              <TextAnimation>
                <h2 className="text-[2rem] font-bold pb-4 md:font-medium leading-[1.875rem] tracking-[-3%] text-title lg:text-[3rem] lg:leading-[3.4rem] lg:tracking-[-0.05rem]">
                  Expert Admission Support for Your Study Abroad Dreams.
                </h2>
              </TextAnimation>
              <TextAnimation>
                <p className="text-sm">
                  At Oceaned Study Abroad, we specialize in securing successful
                  school admissions for students who dream of studying abroad.
                  From selecting the right schools to preparing standout
                  applications, we ensure every step is handled with precision.
                  With a 92% admission success rate, we make your study abroad
                  journey smoother and more achievable.
                </p>
              </TextAnimation>
            </div>

            <div className="mt-8 ">
              <div className="md:flex gap-10 mb-6">
                <BenefitItem
                  index="01"
                  title={"Study Abroad Counselling"}
                  bodytext={
                    "We have placed 100+ international students in some of the world's most prestigious universities."
                  }
                />

                <BenefitItem
                  index="02"
                  title={"Document Evaluation"}
                  bodytext={
                    "We offer free document reviews and evaluations to our applicants to ensure they are adequately ready to begin their study application processes."
                  }
                />
              </div>
              <div className="md:flex gap-10">
                <BenefitItem
                  index="03"
                  title={"Offers of Admission"}
                  bodytext={
                    "We partner with 1500+ international institutions across 20 countries, which gives us direct access to securing offers in no time."
                  }
                />

                <BenefitItem
                  index="04"
                  title={"Visa Guide and Support"}
                  bodytext={
                    "We provide expert visa guidance and personalized support to ensure your application is accurate, complete, and has the highest chance of approval."
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}

export default Benefits;
