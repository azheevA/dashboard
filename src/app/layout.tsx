"use client";

import { RefineThemes, useNotificationProvider } from "@refinedev/antd";
import { Refine } from "@refinedev/core";
import routerProvider from "@refinedev/nextjs-router";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";

import { App as AntdApp, ConfigProvider } from "antd";

import { Layout } from "@/components";
import { authProvider, dataProvider, liveProvider } from "@/providers";

import "@ant-design/v5-patch-for-react-19";
import "@refinedev/antd/dist/reset.css";
import { resources } from "../config/resources";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider theme={RefineThemes.Blue}>
          <AntdApp>
            <DevtoolsProvider>
              <Refine
                routerProvider={routerProvider}
                dataProvider={dataProvider}
                liveProvider={liveProvider}
                notificationProvider={useNotificationProvider}
                authProvider={authProvider}
                resources={resources}
                options={{
                  syncWithLocation: true,
                  warnWhenUnsavedChanges: true,
                  liveMode: "auto",
                }}
              >
                <Layout>{children}</Layout>

                <DevtoolsPanel />
              </Refine>
            </DevtoolsProvider>
          </AntdApp>
        </ConfigProvider>
      </body>
    </html>
  );
}
