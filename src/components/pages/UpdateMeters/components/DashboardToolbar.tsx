import React from "react";
import { Box, Typography } from "@mui/material";

export interface StatusBadgeProps {
  label: string;
  color?:
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "default";
}

const palette = {
  primary: {
    bg: "#EEF2FF",
    border: "#CDD5FF",
    color: "#4C52B2",
  },
  success: {
    bg: "#ECFDF3",
    border: "#B7E4C7",
    color: "#067647",
  },
  warning: {
    bg: "#FFF7E8",
    border: "#F8D9A0",
    color: "#B54708",
  },
  error: {
    bg: "#FEF3F2",
    border: "#F3B8B8",
    color: "#B42318",
  },
  info: {
    bg: "#EFF8FF",
    border: "#B2DDFF",
    color: "#175CD3",
  },
  default: {
    bg: "#F8F9FC",
    border: "#E4E7EC",
    color: "#667085",
  },
};

const StatusBadge = ({
  label,
  color = "default",
}: StatusBadgeProps) => {
  const current = palette[color];

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        px: 1.6,
        py: 0.8,
        borderRadius: 99,
        bgcolor: current.bg,
        border: `1px solid ${current.border}`,
        transition: ".25s",

        "&:hover": {
          transform: "translateY(-1px)",
          boxShadow: "0 8px 18px rgba(0,0,0,.08)",
        },
      }}
    >
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          bgcolor: current.color,
        }}
      />

      <Typography
        sx={{
          fontSize: 13,
          fontWeight: 800,
          color: current.color,
          lineHeight: 1,
        }}
      >
        {label}
      </Typography>
    </Box>
  );
};

export default StatusBadge;