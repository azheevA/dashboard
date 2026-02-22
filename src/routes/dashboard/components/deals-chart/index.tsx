"use client";
import React from "react";
import { useList } from "@refinedev/core";
import type { GetFieldsFromList } from "@refinedev/nestjs-query";

import { DollarOutlined } from "@ant-design/icons";
import { Area, type AreaConfig } from "@ant-design/plots";
import { Card } from "antd";

import { Text } from "@/components";
import type { DashboardDealsChartQuery } from "@graphql/types";

import { DASHBOARD_DEALS_CHART_QUERY } from "./queries";
import { mapDealsData } from "./utils";

type DealChartItem = {
  timeText: string;
  value: number;
  state: string;
};

export const DashboardDealsChart = () => {
  const { result } = useList<GetFieldsFromList<DashboardDealsChartQuery>>({
    resource: "dealStages",
    filters: [{ field: "title", operator: "in", value: ["WON", "LOST"] }],
    meta: {
      gqlQuery: DASHBOARD_DEALS_CHART_QUERY,
    },
  });

  const dealData = React.useMemo<DealChartItem[]>(() => {
    return mapDealsData(result?.data) ?? [];
  }, [result?.data]);

  const config: AreaConfig = {
    data: dealData,
    xField: "timeText",
    yField: "value",
    seriesField: "state",

    legend: {
      offsetY: -6,
    },

    tooltip: {
      formatter: (datum: DealChartItem) => ({
        name: datum.state === "WON" ? "Выигранные" : "Проигранные",
        value: `${(datum.value / 1000).toLocaleString()} тыс.$`,
      }),
    },
  };

  return (
    <Card
      style={{ height: "100%" }}
      styles={{
        header: { padding: "8px 16px" },
        body: { padding: "24px 24px 0px 24px" },
      }}
      title={
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <DollarOutlined />
          <Text size="sm" style={{ marginLeft: ".5rem" }}>
            Сделки
          </Text>
        </div>
      }
    >
      <Area {...config} height={325} />
    </Card>
  );
};
