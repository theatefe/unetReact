import React from "react";
import CountUp from "react-countup";

// MUI
import { Box, Grid, Typography } from "@mui/material";

import PendingActionsIcon from "@mui/icons-material/PendingActions";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import CancelPresentationRoundedIcon from "@mui/icons-material/CancelPresentationRounded";

const BoxCardTopChart = ({ kpiData }) => {
  const kpiConfig = {
    total: {
      color: "#3B82F6",
      Icon: PrecisionManufacturingIcon,
    },
    open: {
      color: "#A78BFA",
      Icon: PendingActionsIcon,
    },
    closed: {
      color: "#10B981",
      Icon: TaskAltIcon,
    },
    rejected: {
      color: "#EF4444",
      Icon: CancelPresentationRoundedIcon,
    },
  };

  const KpiCard = ({ title, value, color, Icon }: any) => (
    <Box
      sx={{
        height: 180,
        p: 3,
        borderRadius: 4,
        bgcolor: "#fff",
        border: "1px solid #E2E8F0",
        borderTop: `1px solid ${color}`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: ".3s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 10px 30px rgba(15,23,42,.08)",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            color: "#64748B",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {title}
        </Typography>

        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            bgcolor: `${color}15`,
            color,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {Icon && <Icon />}
        </Box>
      </Box>

      {/* Value */}
      <Typography
        sx={{
          fontSize: 42,
          fontWeight: 800,
          color: "#0F172A",
          lineHeight: 1,
        }}
      >
        <CountUp
          end={Number(value)}
          duration={1.5}
          separator=","
        />
      </Typography>

      {/* Footer */}
      <Typography
        sx={{
          fontSize: 12,
          color: "#94A3B8",
        }}
      >
        آخرین بروزرسانی: امروز
      </Typography>
    </Box>
  );

  return (
    <>
      {kpiData.map((item: any) => {
        const config = kpiConfig[item.key];

        return (
          <Grid
            item
            xs={12}
            sm={6}
            md={3}
            key={item.key}
          >
            <KpiCard
              title={item.title}
              value={item.value}
              color={config?.color || "#64748B"}
              Icon={config?.Icon}
            />
          </Grid>
        );
      })}
    </>
  );
};

export default BoxCardTopChart;