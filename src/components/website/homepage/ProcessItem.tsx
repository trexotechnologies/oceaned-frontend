import React from "react";

function ProcessItem({ number, title }: { number: string; title: string }) {
  return (
    <div className="border-b-1 md:px-6 pt-6 md:pt-8 pb-4 md:pb-6 border-[#242424]">
      <p className="  font-medium">
        <span className="text-[#6A6D70] font-semibold text-[1.6rem] md:text-[2.4rem]">
          {number}&nbsp;
        </span>
        <span className="text-white  text-[1.4rem] md:text-[2.2rem]">
          {" "}
          {title}
        </span>
      </p>
    </div>
  );
}

export default ProcessItem;
