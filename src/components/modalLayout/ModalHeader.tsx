import React from 'react';
// MUI **************************************************
import {
  Avatar,
  Box,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
// MUi Icon **************************************************
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";


interface ModalHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  onClose: () => void;
}

const ModalHeader = ({
  title,
  subtitle,
  icon,
  onClose,
}: ModalHeaderProps) => {
  // RETURN **************************************************
  return (
    <Box
      sx={{
        position: "relative",
        px: 3.5,
        pt: 2.5,
        pb: 2.1,
        bgcolor: "#ffffff",
        borderBottom: "1px solid #ECEFF5",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,

          background:
            "linear-gradient(90deg,#4F46E5,#7C3AED,#06B6D4)",
        }}
      />

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
        >
          <Avatar
            sx={{
              width: 58,
              height: 58,

              bgcolor: "#effffe",

              color: "#3f3f8c",

              border: "2px solid white",

              boxShadow:
                "0 8px 25px rgba(79,70,229,.18)",
            }}
          >
            {icon}
          </Avatar>

          <Box>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
            >
              <Typography
                variant="subtitle1"
                fontSize={17}
                fontWeight={800}
                color="#2D336B"
              >
                {title}
              </Typography>
            </Stack>

            <Typography
              color="#6B7280"
              fontSize={13}
            >
              {subtitle}
            </Typography>
          </Box>
        </Stack>

        <IconButton
          onClick={onClose}
          sx={{
            width: 42,
            height: 42,

            borderRadius: 2,

            bgcolor: "#F8FAFC",

            border: "1px solid #E5E7EB",

            transition: ".25s",

            "&:hover": {
              bgcolor: "#EEF2FF",

              color: "#4F46E5",

              transform: "rotate(90deg)",
            },
          }}
        >
          <CloseRoundedIcon />
        </IconButton>
      </Stack>
    </Box>
  );
};
export default ModalHeader;
