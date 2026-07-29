import React from "react";
import {
  Avatar,
  Box,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

const DashboardHeader = ({ list }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        mb: 1,
        p: 2,
        borderRadius: "22px",
        border: "1px solid #E8EEF7",
        background: "linear-gradient(135deg,#FFFFFF,#FBFCFF)",
        boxShadow: "0 8px 24px rgba(15,23,42,.04)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          left: -50,
          top: -50,
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: "#2563EB08",
          filter: "blur(20px)",
        },
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        {/* اطلاعات داشبورد */}
        <Stack
          direction="row"
          spacing={1.8}
          alignItems="center"
        >
          <Avatar
            sx={{
              width: 50,
              height: 50,
              borderRadius: 3,
              background:
                "linear-gradient(135deg,#2563EB,#3B82F6)",
              boxShadow: "0 8px 18px rgba(37,99,235,.20)",
              "& svg": {
                fontSize: 26,
              },
            }}
          >
            <DashboardRoundedIcon />
          </Avatar>

          <Box>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 800,
                color: "#0F172A",
              }}
            >
              داشبورد شاخص عملکرد تجهیزات
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              mt={0.5}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#64748B",
                }}
              >
                پایش شاخص‌های عملکرد تجهیزات
              </Typography>

              <Box
                sx={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  bgcolor: "#CBD5E1",
                }}
              />

              <Typography
                sx={{
                  fontSize: 12,
                  color: "#2563EB",
                  fontWeight: 700,
                }}
              >
                امروز 14:35
              </Typography>
            </Stack>
          </Box>
        </Stack>

        {/* دکمه */}
        <IconButton
          onClick={list}
          color="primary"
          sx={{
            width: 152,
            height: 42,
            borderRadius: 3,

            bgcolor: "#EFF6FF",

            "&:hover": {
              bgcolor: "#DBEAFE",
            },
          }}
        >
          <Typography variant="caption" className="p-1">به‌روزرسانی داده‌ها</Typography>
          <RefreshRoundedIcon />
        </IconButton>
      </Stack>
    </Paper>
  );
};

export default DashboardHeader;