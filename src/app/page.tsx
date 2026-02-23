import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to Oceaned Study Abroad",
};
const Home = dynamic(() => import("@/components/website/homepage/index"));
const HomePage = () => {
  return <Home />;
};
export default HomePage;
