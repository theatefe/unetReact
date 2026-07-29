import ReactECharts from "echarts-for-react";

import {
  Avatar,
  Box,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import DonutLargeRoundedIcon from "@mui/icons-material/DonutLargeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import UpdateRoundedIcon from "@mui/icons-material/UpdateRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

const option = {
  tooltip: {
    trigger: "item",
  },

  legend: {
    show: false,
  },

  series: [
    {
      type: "pie",

      radius: ["68%", "84%"],

      avoidLabelOverlap: false,

      label: {
        show: false,
      },

      itemStyle: {
        borderColor: "#fff",
        borderWidth: 4,
      },

      data: [
        {
          value: 210,
          name: "بروزرسانی شده",
          itemStyle: {
            color: "#10B981",
          },
        },
        {
          value: 18,
          name: "نیاز به بروزرسانی",
          itemStyle: {
            color: "#F59E0B",
          },
        },
        {
          value: 17,
          name: "دارای تأخیر",
          itemStyle: {
            color: "#EF4444",
          },
        },
      ],
    },
  ],
};

const StatusDonutChart = ({
  items,
}) => {

  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        p: 2.5,
        borderRadius: "26px",
        position: "relative",
        overflow: "hidden",

        border: "1px solid rgba(226,232,240,.9)",

        background:
          "linear-gradient(180deg,#FFFFFF 0%,#FBFCFF 100%)",

        boxShadow:
          "0 8px 24px rgba(15,23,42,.04)",

        "&::before": {
          content: '""',
          position: "absolute",
          left: -70,
          top: -80,
          width: 170,
          height: 170,
          borderRadius: "50%",
          background: "#2563EB10",
          filter: "blur(35px)",
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2.5}
      >
        <Stack
          direction="row"
          spacing={1.8}
          alignItems="center"
        >
          <Avatar
            sx={{
              width: 54,
              height: 54,
              borderRadius: "18px",

              background:
                "linear-gradient(135deg,#2563EB,#3B82F6)",

              boxShadow:
                "0 10px 24px rgba(37,99,235,.18)",

              "& svg": {
                fontSize: 28,
              },
            }}
          >
            <DonutLargeRoundedIcon />
          </Avatar>

          <Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 17,
              }}
            >
              وضعیت شاخص‌های عملکرد
            </Typography>

            <Typography
              sx={{
                mt: .4,
                fontSize: 13,
                color: "#64748B",
              }}
            >
              توزیع وضعیت تجهیزات
            </Typography>
          </Box>
        </Stack>

        <Chip
          label="امروز"
          size="small"
          sx={{
            bgcolor: "#EFF6FF",
            color: "#2563EB",
            fontWeight: 700,
          }}
        />
      </Stack>

      {/* Chart */}
      <Box
        sx={{
          position: "relative",
          height: 240,
        }}
      >
        <ReactECharts
          option={option}
          style={{
            width: "100%",
            height: "100%",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,

            display: "flex",

            flexDirection: "column",

            alignItems: "center",

            justifyContent: "center",

            pointerEvents: "none",
          }}
        >
          <Typography
            sx={{
              fontSize: 42,
              fontWeight: 900,
              lineHeight: 1,
              color: "#0F172A",
            }}
          >
            245
          </Typography>

          <Typography
            sx={{
              mt: .6,
              fontSize: 13,
              color: "#64748B",
            }}
          >
            کل تجهیزات
          </Typography>
        </Box>
      </Box>

      {/* Status */}
      <Stack
        spacing={1}
        mt={2}
      >
        {[
          {
            title: "بروزرسانی شده",
            value: 210,
            color: "#10B981",
            icon: <CheckCircleRoundedIcon fontSize="small" />,
          },
          {
            title: "نیاز به بروزرسانی",
            value: 18,
            color: "#F59E0B",
            icon: <UpdateRoundedIcon fontSize="small" />,
          },
          {
            title: "دارای تأخیر",
            value: 17,
            color: "#EF4444",
            icon: <WarningAmberRoundedIcon fontSize="small" />,
          },
        ].map((item) => (
          <Box
            key={item.title}
            sx={{
              px: 1.5,
              py: 1.1,

              borderRadius: 3,

              border: "1px solid #EEF2F7",

              bgcolor: "#FCFDFE",

              display: "flex",

              alignItems: "center",

              justifyContent: "space-between",

              transition: ".25s",

              "&:hover": {
                bgcolor: `${item.color}08`,
              },
            }}
          >
            <Stack
              direction="row"
              spacing={1.2}
              alignItems="center"
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,

                  bgcolor: `${item.color}15`,

                  color: item.color,
                }}
              >
                {item.icon}
              </Avatar>

              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                {item.title}
              </Typography>
            </Stack>

            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 18,
                color: item.color,
              }}
            >
              {item.value}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Paper>
  );

};

export default StatusDonutChart;