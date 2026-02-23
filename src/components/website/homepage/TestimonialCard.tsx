import Image, { StaticImageData } from "next/image";
import React from "react";

interface Props {
  body: string;
  client: string;
  role: string;
  imgUrl: StaticImageData;
}

function TestimonialCard({ body, client, role, imgUrl }: Props) {
  return (
    <div className="bg-white min-w-[18rem] h-[18rem] mb-6 rounded-xl p-8">

      <Image src={imgUrl} alt={""} width={48} height={48} />
      <p className="py-4">{body}</p>

      <div>
        <p className="text-[1rem] font-semibold">{client}</p>
        <p className="text-primary">{role}</p>
      </div>
    </div>
  );
}

export default TestimonialCard;
