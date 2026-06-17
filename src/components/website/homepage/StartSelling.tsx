import SectionWrapper from "@/components/shared/SectionWrapper";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function StartSelling() {
  return (
    <div className="bg-white">
      <SectionWrapper>
        <div className="m-auto w-full text-center md:max-w-sm lg:max-w-[48rem]  my-[8rem]">
          <div className="flex mb-10 justify-center">
            <Image src={"/maureen.png"} width={800} height={400} alt={""} />
          </div>
          <h2
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-[1.5rem] font-medium leading-[1.875rem] tracking-[-3%] text-title lg:text-[4.6rem] lg:leading-[5rem] lg:tracking-[-0.05rem]"
          >
            {/* Ready to Begin Your Study Abroad Journey Today? */}
            Talk to our expert study abroad consultant
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="350"
            className="m-auto mt-2 w-full max-w-[25rem] lg:max-w-[38rem]  text-sm tracking-[-2%] text-body lg:text-base"
          >
            Meet Maureen John, our go-to study abroad guru and Head of Ops.
            She&apos;s done the international student thing herself and so she
            totally gets how wild (and confusing) the whole process can be. From
            program selection to visa chaos, she&apos;s been through it all and now
            she&apos;s here to help you do it better. Ready to make your study abroad
            dreams happen? Have a convo with Maureen.
          </p>
          <Link href={"https://selar.com/p70255"}>
            <Button
              data-aos="fade-up"
              data-aos-delay="200"
              className="my-8 cursor-pointer"
              size="lg"
            >
              Talk to Maureen
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </div>
  );
}

export default StartSelling;
