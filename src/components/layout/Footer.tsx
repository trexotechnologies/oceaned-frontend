import React from "react";
// import PaddingWrapper from "@/components/layouts/PaddingWrapper";
import Link from "next/link";
import SectionWrapper from "../shared/SectionWrapper";
import { OceanedBlueLogo } from "@/icons";

function Footer() {
  // const company = [
  //   { text: "Home", key: "home" },
  //   { text: "About", key: "about" },
  //   { text: "Pricing", key: "pricing" },
  //   { text: "Marketplace", key: "marketplace" },
  // ];
  const products = [
    { text: "Admission Application", key: " https://selar.com/8652s3" },
    { text: "Consultation", key: "https://selar.com/r314u2" },
    { text: "CV/Resume Writing", key: "https://selar.com/210pl5" },
    { text: "Statement of Purpose writing", key: "https://selar.com/778383" },
    { text: "LinkedIn Profile Optimization", key: "https://selar.com/83v1dp" },
    { text: "Cover letter Writing", key: "https://selar.com/14fl24" },
  ];

  const socials = [
    {
      text: "LinkedIn",
      key: "https://www.linkedin.com/company/oceaned-consults/",
    },
    {
      text: "Instagram",
      key: "https://www.instagram.com/oceanedstudy_abroad/",
    },
    {
      text: "Facebook",
      key: "https://web.facebook.com/people/Oceaned-Study-Abroad-Consults/61576348011288/",
    },
    {
      text: "WhatsApp",
      key: "https://chat.whatsapp.com/I0cA7TU7sjF7Uk1YRKlt4a",
    },
    { text: "Tiktok", key: "https://www.tiktok.com/@oceanedstudyabroad" },
  ];

  const legal = [
    { text: "Terms of Service", key: "/terms-and-conditions" },
    // { text: "Privacy Policy", key: "privacypolicy" },
    // { text: "Sitemap", key: "sitemap" },
    // { text: "Cookie Settings", key: "cookiesettings" },
  ];

  return (
    <div className="pt-18 pb-6">
      <SectionWrapper className="flex flex-col gap-14">
        <div className="pb-8 lg:flex justify-between">
          <div className="relative flex flex-col w-[20rem]  mb-8  gap-4 cursor-pointer">
            <OceanedBlueLogo />

            <p>
              Oceaned Study Abroad Consultants: Your trusted partner for
              admissions, visa guidance, and study abroad success.
            </p>
          </div>
          <div className="md:flex gap-[8rem]">
            <div className="mb-10">
              <h6 className="text-lg font-medium leading-[26px] tracking-[-0.36px]">
                Legal
              </h6>
              <ul className="md:mt-5">
                {legal.map((item) => (
                  <li className="mt-2" key={item.text}>
                    <Link
                      href={item.key}
                      className="text-sm tracking-[-0.4px]"
                      // target="_blank"
                      // rel="noopener noreferrer"
                    >
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-10">
              <h6 className="text-lg font-medium leading-[26px] tracking-[-0.36px]">
                Products
              </h6>
              <ul className="md:mt-5">
                {products.map((item) => (
                  <li className="mt-2" key={item.text}>
                    <Link
                      href={item.key}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm tracking-[-0.4px]"
                    >
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-10">
              <h6 className="text-lg font-medium leading-[26px] tracking-[-0.36px]">
                Socials
              </h6>
              <ul className="md:mt-5">
                {socials.map((item) => (
                  <li className="mt-2" key={item.text}>
                    <Link
                      href={item.key}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm tracking-[-0.4px]"
                    >
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* <div className="mb-10">
              <h6 className="text-lg font-medium leading-[26px] tracking-[-0.36px]">
                Legal
              </h6>
              <ul className="md:mt-5">
                {legal.map((item) => (
                  <li className="mt-2" key={item.text}>
                    <Link
                      href={item.key}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm tracking-[-0.4px]"
                    >
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div> */}
          </div>
        </div>
        <p className="text-sm font-light">
          © Copyright Oceaned 2025, All Rights Reserved.
        </p>
      </SectionWrapper>
    </div>
  );
}

export default Footer;
