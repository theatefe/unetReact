import {
  Avatar,
  Box,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

const KPIStatCard = ({
  title,
  value,
  subtitle,
  icon,
  color,
  progress,
}) => {
  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        overflow: "hidden",
        height: 168,
        p: 2,
        borderRadius: "26px",
        background: `linear-gradient(180deg,#fff 0%,${color}08 100%)`,
        border: "1px solid rgba(226,232,240,.9)",
        boxShadow: `
      0 8px 30px rgba(15,23,42,.05),
      inset 0 1px 0 rgba(255,255,255,.8)
    `,

        "&::before": {
          content: '""',
          position: "absolute",
          width: 220,
          height: 220,
          top: -110,
          left: -100,
          borderRadius: "50%",
          background: `${color}05`,
          filter: "blur(40px)",
        },
      }}
    >
      <Stack
        justifyContent="space-between"
        sx={{ height: "100%" }}
      >
        {/* Header */}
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

              background: `linear-gradient(145deg,${color}22,${color}08)`,

              border: `1px solid ${color}20`,

              color,

              boxShadow: `0 8px 18px ${color}18`,

              "& svg": {
                fontSize: 28,
              },
            }}
          >
            {icon}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0, paddingLeft: 1 }}>
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 600,
                color: "#334155",
                lineHeight: 1.2,
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                mt: .8,
                fontSize: 12,
                color: "#94A3B8",
              }}
            >
              {subtitle}
            </Typography>
            {/* Value */}
            <Typography
              sx={{
                fontSize: 28,
                mt: 2,
                ml: 3,
                fontWeight: 700,
                color: "#0F172A",
                lletterSpacing: "-1px",
                lineHeight: 1,
              }}
            >
              {value}
            </Typography>
          </Box>
        </Stack>

        {/* Footer */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            sx={{
              fontSize: 11,
              color: "#94A3B8",
            }}
          >
            آخرین بروزرسانی امروز
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color,
            }}
          >
            {progress}%
          </Typography>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default KPIStatCard;