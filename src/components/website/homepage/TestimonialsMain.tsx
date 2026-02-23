import SectionWrapper from "@/components/shared/SectionWrapper";
// import Image from "next/image";
import React from "react";
import img1 from "@/assets/testimonailImg/l1.png";
import img2 from "@/assets/testimonailImg/l2.png";
import img3 from "@/assets/testimonailImg/l3.png";
import img4 from "@/assets/testimonailImg/l4.png";
import img5 from "@/assets/testimonailImg/m1.png";
import img6 from "@/assets/testimonailImg/m2.png";
import img7 from "@/assets/testimonailImg/m3.png";
import img8 from "@/assets/testimonailImg/m4.png";
import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  return (
    <div className="bg-[#F5F9FF] pb-20">
      <SectionWrapper>
        <div>
          <div className="m-auto w-full text-center md:max-w-sm lg:max-w-[48rem] mb-20 mt-[6rem]">
            <h1
              data-aos="fade-up"
              data-aos-delay="200"
              className="text-[1.8rem] font-bold md:font-medium leading-[1.875rem] tracking-[-3%] text-title lg:text-[2.5rem] lg:leading-[2.8125rem] lg:tracking-[-0.05rem]"
            >
              What Our Clients Say.
            </h1>
            <p
              data-aos="fade-up"
              data-aos-delay="350"
              className="m-auto mt-2 w-full max-w-[25rem] lg:max-w-[32rem]  text-sm tracking-[-2%] text-body lg:text-base"
            >
              Our Clients success stories speak for us. From securing admissions
              and crafting winning CVs to guiding visa applications, we provide
              the support needed to turn study abroad dreams into reality.
            </p>
          </div>

          <div className=" ">
            <div className="pb-10 md:flex  gap-6 items-center ustify-between">
              <TestimonialCard
                body={
                  "“Oceaned made my dream of studying in Canada a reality. Their admission process was seamless.”"
                }
                client={"Adewale Ojo"}
                role={"BSc Student"}
                imgUrl={img5}
              ></TestimonialCard>

              <TestimonialCard
                body={
                  "“Within weeks, I got my admission letter. Oceaned handled everything perfectly.”"
                }
                client={"Kemi Balogun"}
                role={"Master Student"}
                imgUrl={img1}
              ></TestimonialCard>

              <TestimonialCard
                body={
                  "“Thanks to Oceaned, I’m now enrolled at my dream university in the UK.”"
                }
                client={"Chiamaka Okeke"}
                role={"Phd Student"}
                imgUrl={img2}
              ></TestimonialCard>

              <TestimonialCard
                body={
                  "“They guided me from choosing a school to getting admitted—100% stress-free.”"
                }
                client={"Ibrahim Musa"}
                role={"Master student"}
                imgUrl={img6}
              ></TestimonialCard>
            </div>
            <div className=" md:flex gap-6 items-center ustify-between">
              <TestimonialCard
                body={
                  "“Oceaned’s expertise gave me a 92% chance of admission, and I got in!”"
                }
                client={"Femi Adebayo"}
                role={"Masters Student"}
                imgUrl={img7}
              ></TestimonialCard>

              <TestimonialCard
                body={
                  "“My CV got a complete makeover, and I landed multiple job interviews.”"
                }
                client={"Blessing Etim"}
                role={"Accounting Professional"}
                imgUrl={img3}
              ></TestimonialCard>

              <TestimonialCard
                body={
                  "“Their consultation gave me the clarity I needed to choose the best study route.”"
                }
                client={"Tunde Ajayi"}
                role={"Phd Student"}
                imgUrl={img8}
              ></TestimonialCard>

              <TestimonialCard
                body={
                  "“Oceaned’s expertise gave me a 92% chance of admission, and I got in!”"
                }
                client={"Nneka Umeh"}
                role={"Master student"}
                imgUrl={img4}
              ></TestimonialCard>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}

export default Testimonials;
