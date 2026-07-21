import React from "react";
import {
  Box,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";

export interface PropertyItem {
  label: string;
  value?: React.ReactNode;
}

interface PropertyGridProps {
  items: PropertyItem[];
}

const PropertyGrid = ({
  items,
}: PropertyGridProps) => {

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
            <AssignmentOutlinedIcon />
          </Box>

          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 600,
              color: "#25254F",
            }}
          >
            مشخصات دستورکار
          </Typography>
        </Stack>
      </Box>

      <Divider />

      {/* Body */}
      <Box sx={{ px: 2, py: 1.5 }}>
        {items.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: 1,
              "&:not(:last-child)": {
                borderBottom: "1px solid #F5F6FC",
              },
            }}
          >
            {/* Label */}
            <Typography
              sx={{
                width: 150,
                color: "#8A90A8",
                fontWeight: 500,
                fontSize: 14,
              }}
            >
              {item.label}
            </Typography>

            {/* Value */}
            <Box
              sx={{
                flex: 1,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              {React.isValidElement(item.value) ? (
                item.value
              ) : (
                <Typography
                  sx={{
                    color: "#000000",
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                >
                  {item.value || "-"}
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </Paper>

  );

};

export default PropertyGrid;