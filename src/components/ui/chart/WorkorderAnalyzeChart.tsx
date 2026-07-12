import ReactECharts from "echarts-for-react";
// MUI **************************************
import { Box, Grid, Typography } from "@mui/material";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
// helper ***********************************
import { jalaliDate } from "../../helpers/convertDate.helper";


const WorkorderAnalyzeChart = ({ assetData }) => {
  // OPTIONS
  const workOrderBarOption = () => ({
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
      backgroundColor: "rgba(15,23,42,.9)",
      borderWidth: 0,
      textStyle: {
        color: "#fff",
      },
    },

    grid: {
      left: "3%",
      right: "3%",
      bottom: "5%",
      top: "10%",
      containLabel: true,
    },

    xAxis: {
      type: "category",
      data: assetData.map(item => item.name),

      axisTick: {
        show: false,
      },

      axisLine: {
        lineStyle: {
          color: "#E5E7EB",
        },
      },

      axisLabel: {
        color: "#707070",
        fontSize: 14,
        fonts: "Vazirmatn",
      },
    },

    yAxis: {
      type: "value",

      axisTick: {
        show: false,
      },

      axisLine: {
        show: false,
      },

      splitLine: {
        lineStyle: {
          color: "rgba(148,163,184,.15)",
        },
      },

      axisLabel: {
        color: "#64748B",
      },
    },

    series: [
      {
        type: "bar",

        data: assetData.map(item => item.value),

        barWidth: 35,

        showBackground: true,

        backgroundStyle: {
          color: "rgba(99,102,241,.05)",
        },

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
                color: "#6366F1",
              },
              {
                offset: 1,
                color: "#3B82F6",
              },
            ],
          },
        },

        label: {
          show: true,
          position: "top",
          color: "#334155",
          fontWeight: "bold",
        },
      },
    ],
  });
  //RETURN
  return (
    <Grid item xs={12}>
      <Box
        sx={{
          borderRadius: "24px",
          p: 3,
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(180deg, #ffffff 0%, #F8FAFC 100%)",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          boxShadow: "0 12px 35px rgba(2, 6, 23, 0.06)",
          transition: "all .35s ease",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: `
        0 20px 40px rgba(15,23,42,.12),
        0 8px 12px rgba(15,23,42,.06)
      `,
          },
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            mb: 3,
            pb: 2,
            borderBottom: "1px solid rgba(148,163,184,.12)",
          }}
        >
          {/* Right */}
          <Box
            sx={{
              justifySelf: "start",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: .8,
                px: 1.5,
                py: .7,
                borderRadius: 10,
                bgcolor: "#F8FAFC",
                border: "1px solid rgba(148,163,184,.15)",
              }}
            >
              <CalendarMonthRoundedIcon
                sx={{ color: "#6366F1", fontSize: 18 }}
              />

              <Typography fontSize={12} fontWeight={600}>
                {jalaliDate(new Date())}
              </Typography>
            </Box>
          </Box>

          {/* Center */}
          <Box sx={{ textAlign: "center" }}>
            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 800,
                color: "#0F172A",
              }}
            >
              تجهیزات با بیشترین خرابی
            </Typography>

            <Typography
              sx={{
                mt: .5,
                fontSize: 13,
                color: "#64748B",
              }}
            >
              تعداد دستورکارهای ثبت‌شده برای هر تجهیز
            </Typography>
          </Box>

          {/* Left */}
          <Box
            sx={{
              justifySelf: "end",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: .7,
                px: 1.5,
                py: .7,
                borderRadius: 10,
                background:
                  "linear-gradient(135deg, rgba(99,102,241,.08), rgba(59,130,246,.04))",
                border: "1px solid rgba(99,102,241,.12)",
              }}
            >
              <FiberManualRecordRoundedIcon
                sx={{
                  color: "#10B981",
                  fontSize: 11,
                  animation: "pulse 1.5s infinite",
                }}
              />

              <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                Live Data
              </Typography>
            </Box>
          </Box>
          <Box />
        </Box>

        {/* DIVIDER */}
        {assetData.length > 0 ? (
          <>
            <Box
              sx={{
                mt: 2,
                mb: 2,
                height: 1,
                background:
                  "linear-gradient(90deg, transparent, rgba(99,102,241,.2), transparent)",
              }}
            />

            {/* CHART CONTAINER */}
            <Box
              sx={{
                position: "relative",
                borderRadius: "14px",
                overflow: "visible",
                p: 1,
              }}
            >
              {/* subtle glow */}

              <ReactECharts
                option={workOrderBarOption()}
                style={{ height: 450, width: "100%" }}
              />
            </Box>
          </>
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

export default WorkorderAnalyzeChart;
