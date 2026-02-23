// import SectionWrapper from "@/components/shared/SectionWrapper";
// import HeroTextSection from "./HeroTextSection";
// import img1 from "@/assets/hero-images/hero-img1.png";
// import img2 from "@/assets/hero-images/hero-img2.png";
// import img3 from "@/assets/hero-images/hero-img3.png";
// import img4 from "@/assets/hero-images/hero-img4.png";
// import img5 from "@/assets/hero-images/hero-img5.png";
// import HeroImage from "./HeroImage";
// import Image from "next/image";

// const HeroSection = () => {
//   return (
//     <div className="w-full bg-fade-primary">
//       <SectionWrapper className="relative bg-fade-primary pb-10 pt-28 md:pt-36">
//         <HeroTextSection
//           isHome
//           subTitle="Create a beautiful, fully functional storefront in minutes, no coding needed. From managing inventory to accepting payments, we give you all the tools to grow and scale your business online."
//           btnText="Open an account"
//           btnLink="https://tradia-merchant-frontend.dev.tradia.store/auth/signup"
//         />
//       </SectionWrapper>

//       {/* Desktop View */}
//       <div className="hidden md:flex w-full justify-between items-center gap-4">
//         <HeroImage src={img1} className="animate-img2" />
//         <HeroImage src={img2} className="animate-img2" />
//         <HeroImage src={img3} className="animate-img2" />
//         <HeroImage src={img4} className="animate-img2" />
//         <HeroImage src={img5} className="animate-img2" />
//       </div>


//     <div className="flex md:hidden w-full justify-between items-center gap-1 px-2">
//         {[img1, img2, img3, img4, img5].map((img, index) => (
//           <div key={index} className="w-[20%]">
//             <Image
//               src={img}
//               alt={`image-${index}`}
//               className="w-full h-auto object-contain animate-img2"
//             />
//           </div>
//         ))}
//       </div> 

    
//       <div className="md:hidden w-full overflow-x-auto">
//         <div className="flex flex-nowrap items-center gap-4 px-2">
//           {[img1, img2, img3, img4, img5].map((img, index) => (
//             <div key={index} className="flex-shrink-0 w-[150px]">
//               <Image
//                 src={img}
//                 alt={`image-${index}`}
//                 className="w-full h-auto object-contain animate-img2"
//               />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeroSection;
