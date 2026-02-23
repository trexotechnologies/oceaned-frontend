import React, { ReactNode } from "react";
import Link from "next/link";

interface Props {
  icon: ReactNode;
  title: string;
  // description: string;
  link: string;
}
function WhyChooseUsCard({ icon, title, link }: Props) {
  return (
    <div className="w-full md:w-[14.8rem] mb-10 border p-4 rounded-xl hover:text-white hover:bg-primary">
      <Link href={link}>
        <div>
          {icon}
          <h6 className="text-[1.2rem] font-medium pt-2">{title}</h6>
        </div>

        {/* <p>{description}</p> */}
      </Link>
    </div>
  );
}

export default WhyChooseUsCard;
