import { Button } from "@/components/ui/button";
import Link from "next/link";

interface HeroTextSectionProps {
  isHome?: boolean;
  title?: string;
  subTitle: string;
  btnText: string;
  btnLink: string;
}
const HeroTextSection = ({
  isHome,
  title,
  subTitle,
  btnText,
  btnLink,
}: HeroTextSectionProps) => {
  return (
    <div className="m-auto w-full text-center md:max-w-sm lg:max-w-[48rem]">
      {isHome ? (
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-[2.4rem] font-semibold leading-[2.6rem] tracking-[-3%] text-title lg:text-[4rem] lg:leading-[4rem] lg:tracking-[-0.05rem]"
        >
          Launch Your Online Store. Sell More, Stress Less!
        </h1>
      ) : (
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-[1.5rem] font-medium leading-[1.875rem] tracking-[-3%] ttext-title lg:text-[2.5rem] lg:leading-[2.8125rem] lg:tracking-[-0.05rem]"
        >
          {title}
        </h1>
      )}
      <p
        data-aos="fade-up"
        data-aos-delay="350"
        className="m-auto mt-2 w-full max-w-[25rem] lg:max-w-[32rem]  text-sm tracking-[-2%] text-body lg:text-base"
      >
        {subTitle}
      </p>
      <div className="flex gap-4 my-8 justify-center ">
        <Link href={btnLink}>
          <Button
            data-aos="fade-up"
            data-aos-delay="200"
            className="mb-6"
            
          >
            {btnText}
          </Button>
        </Link>
        <Link href={"#"}>
          <Button
            data-aos="fade-up"
            data-aos-delay="200"
            className="  bg-gray-100"
         
            variant={"ghost"}
          >
            Request Demo
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default HeroTextSection;
