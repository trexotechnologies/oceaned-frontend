import React from "react";

interface BenefitCardProp {
  title: string;
  bodytext: string;
}

function QuickServiceItem({ title, bodytext }: BenefitCardProp) {
  return (
    <div className="w-[20rem]">
      <div>
        <h5 className="text-[1.5rem]  tracking-[-2%] text-title lg:text-[1.2rem] font-semibold lg:tracking-[-0.02rem] mb-[1.4rem]">
        
          <br />
          {title}
        </h5>
      </div>
      <p  className="text-[0.9rem]">{bodytext}</p>
    </div>
  );
}

export default QuickServiceItem;
