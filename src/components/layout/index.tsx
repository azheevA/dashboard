import React from "react";
import dynamic from "next/dynamic";
import { ThemedTitle } from "@refinedev/antd";
import { Header } from "./header";
import { GitHubBanner } from "@refinedev/core";
const ThemedLayout = dynamic(
  () => import("@refinedev/antd").then((mod) => mod.ThemedLayout),
  { ssr: false },
);

export const Layout = ({ children }: React.PropsWithChildren) => {
  return (
    <>
      {/* <GitHubBanner /> */}
      <ThemedLayout
        Header={Header}
        Title={(titleProps) => {
          return <ThemedTitle {...titleProps} text="Ghost Raven" />;
        }}
      >
        {children}
      </ThemedLayout>
    </>
  );
};
