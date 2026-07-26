import React from "react";
import ReactECharts from "echarts-for-react";
// MUI **************************************
import { Box, Grid, Typography } from "@mui/material";
// helper ***********************************
import { jalaliDate } from "../../helpers/convertDate.helper";


const WorkorderAreaChart = ({ stateData }) => {
  const today = new Date();
  //STYLE
  const cardStyle = {
    position: "relative",
    p: 3,
    height: "100%",
    borderRadius: "24px",
    overflow: "hidden",
    background: "#fff",
    border: "1px solid rgba(255,255,255,0.4)",
    boxShadow: `
    0 10px 30px rgba(15,23,42,.08),
    0 1px 3px rgba(15,23,42,.04)
  `,
    transition: "all .35s ease",
    "&::before": {
      content: '""',
      position: "absolute",
      inset: 0,
      borderRadius: "24px",
      padding: "1px",
      background:
        "linear-gradient(135deg, rgba(99,102,241,.35), rgba(59,130,246,.15), rgba(168,85,247,.25))",
      WebkitMask:
        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
      WebkitMaskComposite: "xor",
      pointerEvents: "none",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      width: 180,
      height: 180,
      top: -90,
      left: -90,
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(99,102,241,.12), transparent 70%)",
      pointerEvents: "none",
    },

    "&:hover": {
      transform: "translateY(-6px)",

      boxShadow: `
      0 20px 40px rgba(15,23,42,.12),
      0 8px 12px rgba(15,23,42,.06)
    `,
    },
  };
  // HEADER ROW
  const HeaderRow = ({
    title,
  }: any) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 2,
      }}
    >
      <Box>
        <Typography
          sx={{
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          {title}
        </Typography>
      </Box>

      <Typography>
        {jalaliDate(today)}
      </Typography>
    </Box>
  );
  // OPTIONS
  const workOrderAreaOption = (data: any[]) => {
    return {
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        borderColor: "transparent",
        textStyle: {
          color: "#fff",
          fontSize: 12,
        },
      },

      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        top: "8%",
        containLabel: true,
      },

      xAxis: {
        type: "category",
        boundaryGap: false,
        data: data.map((d) => d.name),
        axisLine: {
          lineStyle: {
            color: "rgba(148, 163, 184, 0.3)",
          },
        },
        axisLabel: {
          color: "#64748B",
          fontSize: 11,
        },
      },

      yAxis: {
        type: "value",
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: "#64748B",
          fontSize: 11,
        },
        splitLine: {
          lineStyle: {
            color: "rgba(148, 163, 184, 0.15)",
          },
        },
      },

      series: [
        {
          name: "درخواست‌ها",
          type: "line",
          data: data.map((d) => d.value),

          smooth: true,

          symbol: "circle",
          symbolSize: 6,

          lineStyle: {
            width: 3,
            color: "#6366F1",
          },

          itemStyle: {
            color: "#6366F1",
            borderColor: "#fff",
            borderWidth: 2,
          },

          areaStyle: {
            // 🔥 this is the “Area Chart” part
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(99, 102, 241, 0.35)" },
                { offset: 1, color: "rgba(99, 102, 241, 0.02)" },
              ],
            },
          },

          emphasis: {
            focus: "series",
          },
        },
      ],
    };
  };
  //RETURN
  return (
    <Grid item xs={12} lg={7}>
      <Box
        sx={{
          ...cardStyle,
          position: "relative",
          overflow: "hidden",
          borderRadius: "24px",
          background:
            "linear-gradient(180deg, #ffffff 0%, #F8FAFC 100%)",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          boxShadow: "0 12px 35px rgba(2, 6, 23, 0.06)",
        }}
      >
        {/* TOP HEADER */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          {/* TITLE + INSIGHT */}
          <Box>
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 700,
                color: "#0F172A",
              }}
            >
              وضعیت دستورکارها
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#64748B",
                mt: 0.5,
              }}
            >
              گزارشی از روند تغییرات در وضعیت دستورکارها
            </Typography>
          </Box>

          {/* RANGE SELECTOR */}
          <HeaderRow
            title=""
          />
        </Box>

        {/* SMART INSIGHT BAR */}
        <Box
          sx={{
            mt: 2,
            mb: 2,
            p: 1.5,
            borderRadius: "16px",

            background:
              "linear-gradient(135deg, rgba(99,102,241,.08), rgba(59,130,246,.04))",

            border: "1px solid rgba(99,102,241,.12)",

            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* LEFT: insight */}
          <Typography sx={{ fontSize: 12, color: "#475569" }}>
            آخرین به‌روزرسانی:{" "}
            <b style={{ color: "#0F172A" }}>لحظه‌ای</b>
          </Typography>

          {/* RIGHT: status */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "#10B981",
                boxShadow: "0 0 10px #10B981",
              }}
            />
            <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
              Live Data
            </Typography>
          </Box>
        </Box>
        {/* CHART WRAPPER (NEW IMPROVEMENT) */}
        {stateData && stateData.length > 0 ? (
          <Box
            sx={{
              position: "relative",
              borderRadius: "18px",
              overflow: "hidden",
              px: 1,
            }}
          >
            {/* subtle background glow */}
            <Box
              sx={{
                position: "absolute",
                top: -80,
                right: -80,
                width: 200,
                height: 200,
              }}
            />

            <ReactECharts
              option={workOrderAreaOption(stateData)}
              style={{ height: 340, width: "100%" }}
            />
          </Box>
        ) : (
          <Box
            sx={{
              height: 320,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "18px",
              border: "1px dashed #CBD5E1",
              bgcolor: "#F8FAFC",
            }}
          >
            <Typography
              sx={{
                fontSize: 14,
                color: "#64748B",
                fontWeight: 500,
              }}
            >
              دیتایی برای نمایش وجود ندارد.
            </Typography>
          </Box>
        )}
      </Box>
    </Grid>
  );
};

export default WorkorderAreaChart;
