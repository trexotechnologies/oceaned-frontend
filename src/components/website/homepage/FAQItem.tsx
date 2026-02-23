import React from "react";

interface BenefitCardProp {
  title: string;
  bodytext: string;
}

function FAQItem({ title, bodytext }: BenefitCardProp) {
  return (
    <div className="w-[20rem]  mb-10">
      <div>
        <h6 className="text-[1.5rem]  tracking-[-3%] text-title lg:text-[1.2rem] font-semibold  leading-[1.8rem]  lg:tracking-[-0.05rem] mb-[0.6rem]">
          {title}
        </h6>
      </div>
      <p className="text-[0.9rem]">{bodytext}</p>
    </div>
  );
}

export default FAQItem;
