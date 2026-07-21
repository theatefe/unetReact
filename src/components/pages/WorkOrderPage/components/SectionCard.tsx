import React from "react";
import {
  Box,
  Divider,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

interface SectionCardProps {
  description?: React.ReactNode;
}

const SectionCard = ({
  description,
}: SectionCardProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 2,
        border: "1px solid #E8ECF7",
        bgcolor: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Header */}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          py: 1.5,
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
        >
          <Box
            sx={{
              width: 32,
              height: 32,
              color: "#6A5AE0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <DescriptionOutlinedIcon />
          </Box>

          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 600,
              color: "#25254F",
            }}
          >
            شرح دستورکار
          </Typography>
        </Stack>
      </Box>
      <Divider />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
          p: 2,
          "&:not(:last-child)": {
            borderBottom: "1px solid #F5F6FC",
          },
        }}
      >
        <Typography
          sx={{
            color: "#2b2b2b",
            fontWeight: 500,
            fontSize: 14,
          }}
        >
          {description}
        </Typography>
      </Box>
    </Paper>
  );
};

export default SectionCard;


