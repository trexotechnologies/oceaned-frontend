"use client";

import { cn } from "@/lib/utils";
// import Aos from 'aos';
import { ReactNode } from "react";

const SectionWrapper = ({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) => {
  // useEffect(() => {
  //   Aos.init({ duration: 600, once: true });
  // }, []);
  return (
    <section
      // data-aos="fade-up"
      // data-aos-delay="150"
      className={cn(
        "mx-auto h-full w-full max-w-[1440px] p-6 md:px-20 lg:px-6 xl:px-20",
        className
      )}
      id={id}
    >
      {children}
    </section>
  );
};

export default SectionWrapper;
