import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Terms And Conditions",
  description: "Our terms of Service",
};
const TermsAndConditions = dynamic(
  () => import("@/components/website/terms-and-conditions/index")
);
const TermsAndConditionsPage = () => {
  return <TermsAndConditions />;
};
export default TermsAndConditionsPage;
