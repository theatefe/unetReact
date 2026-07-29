import React from 'react';
import ReactECharts from "echarts-for-react";

import {
  Avatar,
  Box,
  Chip,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
// MUI ICON ******************************************************
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
// HELPER ********************************************************
import { jalaliDateMonth } from '../../../helpers/convertDate.helper';


const UpdateTrendChart = ({ list }) => {
  const [tab, setTab] = React.useState("ALL");
  const months = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];
  const filteredData = React.useMemo(() => {
    if (tab === "ALL") return list;

    return list.filter(
      (item) => item.assetCategoryId === tab
    );
  }, [list, tab]);
  const chartData = React.useMemo(() => {
    const values = new Array(12).fill(0);

    filteredData.forEach((item) => {
      if (!item.lastUpdatedAt) return;

      const monthText = jalaliDateMonth(item.lastUpdatedAt);
      const month = months.findIndex(m => m == monthText);

      values[month] += Number(item.currentValue ?? 0);
    });

    return values;
  }, [filteredData]);
  const categories = [
    {
      value: "ALL",
      label: "همه",
    },
    ...Array.from(
      new Map<
        string,
        { value: string; label: string }
      >(
        list.map((item) => [
          item.assetCategoryId,
          {
            value: item.assetCategoryId,
            label: item.assetCategoryName,
          },
        ])
      ).values()
    ),
  ];
  const option = {
    grid: {
      left: 20,
      right: 20,
      top: 30,
      bottom: 25,
      containLabel: true,
    },

    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },

    xAxis: {
      type: "category",

      data: months,

      axisLine: {
        lineStyle: {
          color: "#E2E8F0",
        },
      },

      axisLabel: {
        color: "#64748B",
        fontSize: 11,
      },
    },

    yAxis: {
      type: "value",

      splitLine: {
        lineStyle: {
          color: "#EEF2F7",
        },
      },

      axisLabel: {
        color: "#64748B",
      },
    },

    series: [
      {
        type: "bar",

        data: chartData,

        barWidth: 22,

        itemStyle: {
          borderRadius: [8, 8, 0, 0],

          color: {
            type: "linear",

            x: 0,
            y: 0,
            x2: 0,
            y2: 1,

            colorStops: [
              {
                offset: 0,
                color: "#3B82F6",
              },
              {
                offset: 1,
                color: "#2563EB",
              },
            ],
          },
        },

        emphasis: {
          itemStyle: {
            shadowBlur: 18,
            shadowColor: "rgba(37,99,235,.35)",
          },
        },
      },
    ],
  };
  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: "24px",
        overflow: "hidden",

        border: "1px solid rgba(226,232,240,.9)",

        background: "linear-gradient(180deg,#FFFFFF,#FBFCFF)",

        boxShadow: "0 8px 24px rgba(15,23,42,.04)",

        position: "relative",

        "&::before": {
          content: '""',
          position: "absolute",
          width: 150,
          height: 150,
          top: -70,
          left: -60,
          borderRadius: "50%",
          background: "#2563EB10",
          filter: "blur(30px)",
        },
      }}
    >
      {/* Header */}

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          px: 2.5,
          pt: 2.2,
          pb: 0.5,
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
        >
          <Avatar
            sx={{
              width: 48,
              height: 48,

              borderRadius: "16px",

              background:
                "linear-gradient(135deg,#2563EB,#3B82F6)",

              boxShadow:
                "0 8px 18px rgba(37,99,235,.18)",

              "& svg": {
                fontSize: 24,
              },
            }}
          >
            <AccessTimeRoundedIcon />
          </Avatar>

          <Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 16,
                lineHeight: 1,
              }}
            >
              میزان کارکرد تجهیزات
            </Typography>

            <Typography
              sx={{
                mt: .4,
                color: "#64748B",
                fontSize: 12,
              }}
            >
              تعداد ثبت‌های انجام شده
            </Typography>
          </Box>
        </Stack>
        <Tabs
          value={tab}
          onChange={(e, value) => setTab(value)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            px: 2,
            minHeight: 28,

            "& .MuiTabs-indicator": {
              display: "none",
            },
          }}
        >
          {categories.map((item, index) => (
            <Tab
              key={index}
              value={item.value}
              label={item.label}
              sx={{
                minHeight: 34,
                mr: 1,
                borderRadius: 3,

                textTransform: "none",

                fontWeight: 700,

                color: "#64748B",

                "&.Mui-selected": {
                  color: "#fff",

                  background:
                    "linear-gradient(135deg,#2563EB,#3B82F6)",
                },
              }}
            />
          ))}
        </Tabs>

      </Stack>


      {/* Chart */}

      <Box
        sx={{
          height: 285,
          px: 2,
          pb: 2,
        }}
      >
        <ReactECharts
          option={option}
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </Box>
    </Paper>
  );
};

export default UpdateTrendChart;