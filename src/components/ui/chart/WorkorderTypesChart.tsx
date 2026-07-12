import React from "react";
import ReactECharts from "echarts-for-react";
// MUI **************************************
import { Box, Grid, Typography } from "@mui/material";
// helper ***********************************
import { jalaliDate } from "../../helpers/convertDate.helper";


const WorkorderTypesChart = ({ typeData }) => {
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
  const workOrderTypeOption = (data: any[]) => {
    return {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "shadow",
        },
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
        top: "5%",
        containLabel: true,
      },

      xAxis: {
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

      yAxis: {
        type: "category",
        data: data.map((d) => d.name),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: "#475569",
          fontSize: 12,
          fontWeight: 500,
        },
      },

      series: [
        {
          type: "bar",
          data: data.map((d) => d.value),

          barWidth: 14,

          itemStyle: {
            borderRadius: [0, 10, 10, 0], // rounded right side
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: "rgba(99, 102, 241, 0.9)" },
                { offset: 1, color: "rgba(59, 130, 246, 0.5)" },
              ],
            },
          },

          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: "rgba(99, 102, 241, 0.4)",
            },
          },

          label: {
            show: true,
            position: "right",
            color: "#0F172A",
            fontWeight: 600,
          },
        },
      ],
    };
  };
  //RETURN
  return (
    <Grid item xs={12} lg={5}>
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
              درخواست‌های پیشگیرانه و اصلاحی
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#64748B",
                mt: 0.5,
              }}
            >
              میزان درخواست کارها براساس نوع آنها
            </Typography>
          </Box>
          <HeaderRow
            title=""
          />
        </Box>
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
        {typeData.length > 0 ? (
          <Box
            sx={{
              position: "relative",
              borderRadius: "18px",
              overflow: "hidden",
              px: 1,
            }}
          >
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
              option={workOrderTypeOption(typeData)}
              style={{
                height: 320,
                width: "100%",
              }}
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

export default WorkorderTypesChart;
