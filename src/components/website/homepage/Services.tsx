import SectionWrapper from "@/components/shared/SectionWrapper";
import React from "react";
// import BenefitItem from "./BenefitItem";
import Image from "next/image";
import BenefitImage from "@/assets/serviceimg.png";
// import QuickServiceItem from "./QuickServiceItem";
import WhyChooseUsCard from "./WhyChooseUsCard";
import {
  AdmissionIcon,
  LinkedInIcon,
  ConsultIcon,
  CoverLetterIcon,
  CvIcon,
  PurposeIcon,
} from "@/icons/index";

function Services() {
  return (
    <div className="my-20">
      <SectionWrapper className="relative bg-fade-primary pb-10 pt-12 md:pt-1">
        <div className="w-full flex flex-col-reverse md:flex-row justify-between gap-[4rem] items-center">
          <div className=" ">
            <div className="lg:max-w-[38rem] ">
              <h2 className="text-[2rem] pb-4 font-bold md:font-medium leading-[2rem] tracking-[-3%] text-title lg:text-[3rem] lg:leading-[3.4rem] lg:tracking-[-0.05rem]">
                Everything You Need to Study Abroad, All in One Place
              </h2>
              <p className="text-sm">
                we offer end-to-end solutions to make your study abroad journey
                seamless. From securing school admissions and crafting
                professional CVs and cover letters to providing expert visa
                guidance and connecting you with trusted global partners for
                accommodation and applications, we ensure you have everything
                you need to succeed.
              </p>
            </div>

            <div className="mt-8 ">
              <div className=" mb-6">
                <div className=" md:flex   justify-between">
                  <WhyChooseUsCard
                    icon={<AdmissionIcon />}
                    title={"Admission Application Service"}
                    // description={"$ 208.77"}
                    link={"https://selar.com/8652s3"}
                  />
                  <WhyChooseUsCard
                    icon={<ConsultIcon />}
                    title={"Travel and Study Abroad Consultation"}
                    // description={"$ 53.23"}
                    link={"https://selar.com/r314u2"}
                  />
                  <WhyChooseUsCard
                    icon={<CvIcon />}
                    title={"Professional CV/Resume Writing Service"}
                    // description={"$ 10.44"}
                    link={"https://selar.com/210pl5"}
                  />
                </div>
                <div className="md:flex gap-4">
                  <WhyChooseUsCard
                    icon={<PurposeIcon />}
                    title={"Statement of Purpose writing and review"}
                    // description={"$ 13.92"}
                    link={"https://selar.com/778383"}
                  />
                  <WhyChooseUsCard
                    icon={<LinkedInIcon />}
                    title={"Professional LinkedIn Profile Optimization Service"}
                    // description={"$ 22.96"}
                    link={"https://selar.com/83v1dp"}
                  />
                  <WhyChooseUsCard
                    icon={<CoverLetterIcon />}
                    title={"Professional Cover letter Writing Service"}
                    // description={"$ 5.36"}
                    link={"https://selar.com/14fl24"}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ---------- */}
          <div className="w-[22rem]  md:w-[48rem] ">
            <Image src={BenefitImage} alt={""} className=" !p-0" />
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}

export default Services;
