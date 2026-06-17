"use client";

import { ChildrenProps } from "@/types/base";
import { Fragment } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const WebsiteLayout = ({ children }: ChildrenProps) => {
  return (
    <Fragment>
      <Navbar />
      <main className="min-h-screen w-full flex-1">{children}</main>
      <Footer />
    </Fragment>
  );
};

export default WebsiteLayout;
