"use client";

import { ChildrenProps } from "@/types/base";
import { Fragment } from "react";
import Navbar from "@/components/layout/Navbar";

const WebsiteLayout = ({ children }: ChildrenProps) => {
  return (
    <Fragment>
      <Navbar />
      <main className="min-h-screen w-dvw flex-1">{children}</main>
    </Fragment>
  );
};

export default WebsiteLayout;
