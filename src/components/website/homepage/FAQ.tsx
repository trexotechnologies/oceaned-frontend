import SectionWrapper from "@/components/shared/SectionWrapper";
import Image from "next/image";
import React from "react";
import faqImage from "@/assets/faq-imgs.png";
import FAQItem from "./FAQItem";

function FAQ() {
  return (
    <div className="bg-[#F7F7F7]">
      <SectionWrapper>
        <div className="my-20 flex flex-col gap-18">
          <div className="lg:max-w-[48rem]">
            <h2 className="text-[1.5rem] font-medium leading-[1.875rem] tracking-[-3%] text-title lg:text-[3rem] lg:leading-[3.4rem] lg:tracking-[-0.05rem]">
              Frequently Asked Questions.
            </h2>
            <p>
              Have questions about studying abroad? We’ve answered the most
              common ones to help you make informed decisions—from admission
              requirements to costs, visas, and more.
            </p>
          </div>

          <div className="md:flex gap-16 justify-between">
            <Image src={faqImage} alt={""} className="w-[40rem]" />
            <div>
              <div className="mt-14 ">
                <div className="md:flex gap-10">
                  <FAQItem
                    title={"Do I need IELTS to study abroad?"}
                    bodytext={
                      "Not always. While IELTS is commonly required, many schools in countries like the UK, Canada, and even some in Europe offer waivers or accept alternatives, especially if you’ve previously studied in English."
                    }
                  />
                  <FAQItem
                    title={"What is a blocked account?"}
                    bodytext={
                      "A blocked account is a special bank account that holds your funds to prove financial capacity while studying abroad. It’s commonly used in countries like Germany and Iceland to show you can support yourself during your studies."
                    }
                  />
                </div>
                <div className="md:flex gap-10">
                  <FAQItem
                    title={"How much will it cost me to study abroad?"}
                    bodytext={
                      "The cost depends on the country, school, and program. On average, tuition ranges from $5,000 to $25,000 per year, with living expenses adding $7,000 to $15,000. We help you plan based on your budget and goals."
                    }
                  />

                  <FAQItem
                    title={"How much do I need to study in Canada?"}
                    bodytext={
                      "You’ll need an average of CAD 10,000 to 15,000 per year for tuition, plus about CAD 10,000 for living expenses. This varies by province and institution, and we can guide you based on your preferred school."
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}

export default FAQ;
