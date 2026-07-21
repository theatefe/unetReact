import React from "react";
import {
  Avatar,
  Box,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

export interface HeroBadge {
  label: string;
  color?: string;
  bgColor?: string;
}

export interface HeroInfo {
  icon: React.ReactNode;
  title: string;
  value: React.ReactNode;
}

interface PageHeroProps {
  icon: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  badges?: HeroBadge[];
  infos?: HeroInfo[];
  actions?: React.ReactNode;
}

const PageHero = ({
  icon,
  title,
  subtitle,
  badges = [],
  infos = [],
  actions,
}: PageHeroProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        overflow: "hidden",
        borderRadius: 4,
        border: "1px solid #D9DEF8",
        background:
          "linear-gradient(180deg, #f4f5ff 0%, #e2defd 28%, #d1cdf8 58%, #c5c8f0 82%, #fafbff 100%)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          right: 0,
          top: 0,
          width: 6,
          height: "100%",
          background:
            "linear-gradient(180deg,#4C52B2,#6B74EA)",
        },
      }}
    >
      {/* ================= Header ================= */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 1,
          gap: 3,
        }}
      >
        {/* Right */}
        <Stack direction="row" spacing={3} alignItems="center">

          <Avatar
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: "rgba(249, 247, 255, 0.932)",
              color: "#5C62DC",
            }}
          >
            {icon}
          </Avatar>

          <Box>
            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 600,
                color: "#25254F",
                mb: 0.5,
                mt: 3,
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                color: "#6B7280",
                fontSize: 16,
                fontWeight: 400,
                mb: 2,
              }}
            >
              {subtitle}
            </Typography>
          </Box>

        </Stack>

        {/* Left */}

        <Stack
          direction="row"
          spacing={5}
          divider={<Divider orientation="vertical" flexItem sx={{ borderColor: '#474747', borderStyle: 'dashed', width: '3px' }} />}
        >
          {infos.map((item, index) => (
            <Stack
              key={index}
              spacing={1}
              alignItems="center"
              sx={{
                minWidth: 130,
              }}
            >

              <Box
                sx={{
                  color: "#5C62DC",
                  display: "flex",
                }}
              >
                {item.icon}
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  color: "#343cc9",
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 14,
                  color: "#25254F",
                }}
              >
                {item.value || "-"}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Paper>
  );
};

export default PageHero;