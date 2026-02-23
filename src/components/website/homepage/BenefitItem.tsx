import React from "react";

interface BenefitCardProp {
  title: string;
  bodytext: string;
  index: string;
}

function BenefitItem({ title, bodytext, index }: BenefitCardProp) {
  return (
    <div className="w-[20rem] pb-6">
      <div>
        <h5 className="text-[1.5rem]  tracking-[-2%] text-title lg:text-[1.2rem] font-semibold lg:tracking-[-0.02rem] mb-[1.4rem]">
          <span className="text-[2rem] lg:tracking-[-0.1rem]">
            {index}
            <span className="text-primary">/</span>
          </span>
          <br />
          {title}
        </h5>
      </div>
      <p  className="text-[0.9rem]">{bodytext}</p>
    </div>
  );
}

export default BenefitItem;
