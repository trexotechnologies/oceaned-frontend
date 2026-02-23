import { Fragment } from "react";
import HeroSection from "./HeroSection2";
import Benefits from "./Benefits";
// import WhyChooseUs from "./WhyChooseUs";
import Process from "./Process";
import Testimonials from "./TestimonialsMain";
import FAQ from "./FAQ";
import StartSelling from "./StartSelling";
import FreeConsultation from "./FreeConsultation";
import Services from "./Services";

const Homepage = () => {
  return (
    <Fragment>
      <HeroSection />
      <Benefits />
      <FreeConsultation />
      <Services />
      {/* <WhyChooseUs /> */}
      <Process />
      <Testimonials />
      <StartSelling />
      <FAQ />
    </Fragment>
  );
};

export default Homepage;
