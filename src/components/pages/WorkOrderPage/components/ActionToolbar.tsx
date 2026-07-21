import React from "react";
import {
  Box,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

interface ActionToolbarProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

const ActionToolbar = ({
  title = "عملیات",
  subtitle,
  children,
}: ActionToolbarProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        mb: 1,
        borderRadius: 2,
        border: "1px solid #E3E7F5",
        bgcolor: "#fff",
        overflow: "hidden",
      }}
    >
      <Box sx={{ px: 2, py:2 }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            mb: 0.5,
          }}
        >
          {/* Title */}
          <Box>
            <Typography
              sx={{
                fontWeight: 600,
                color: "#25254F",
                fontSize: 16,
              }}
            >
              {title}
            </Typography>

            {subtitle && (
              <Typography
                sx={{
                  mt: 1,
                  color: "#8A90A8",
                  fontSize: 13,
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>

          {/* Buttons */}
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
          >
            {children}
          </Stack>
        </Box>
      </Box>
    </Paper>
  );
};

export default ActionToolbar;