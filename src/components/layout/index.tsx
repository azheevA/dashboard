import React from "react";

import { ThemedLayout, ThemedTitle } from "@refinedev/antd";
import { Header } from "./header";
import { GitHubBanner } from "@refinedev/core";

export const Layout = ({ children }: React.PropsWithChildren) => {
  return (
    <>
      <GitHubBanner />
      <ThemedLayout
        Header={Header}
        Title={(titleProps) => {
          return <ThemedTitle {...titleProps} text="Refine" />;
        }}
      >
        {children}
      </ThemedLayout>
    </>
  );
};
