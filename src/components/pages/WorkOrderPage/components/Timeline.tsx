import React from "react";
import {
  Box,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import SubdirectoryArrowLeftIcon from '@mui/icons-material/SubdirectoryArrowLeft';
export interface TimelineItem {

  id: number | string;

  title: string;

  description?: string;

  user?: string;

  date?: string;

  icon?: React.ReactNode;

  color?: string;

}

interface TimelineProps {

  items: TimelineItem[];

}

const Timeline = ({

  items

}: TimelineProps) => {

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 1,
        borderRadius: 2,
        border: "1px solid #E7EAF7",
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
            <AccessTimeRoundedIcon fontSize="small"/>
          </Box>

          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 600,
              color: "#25254F",
            }}
          >
            گردش کار
          </Typography>
        </Stack>
      </Box>
      <Divider />
      {/* Timeline */}
      <Box sx={{ px: 2, py: 1.5 }}>
        {items.reverse().map((item, index) => (
          <Box
            key={item.id}
            sx={{
              px: 2,
              display: "flex",
              alignItems: "flex-start",
              position: "relative",
              pb: index === items.length - 1 ? 0 : 3,
            }}
          >
            {/* Right Side */}
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 14,
                  color: "#000000",
                }}
              >
                {item.title}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.7,
                  mt: 0.5,
                }}
              >
                <SubdirectoryArrowLeftIcon
                  sx={{
                    color: "#8B5CF6",
                    fontSize: 16,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 14,
                    color: "#4e4e4e",
                  }}
                >
                  {item.user}
                </Typography>
              </Box>

              {item.description && (
                <Box
                  sx={{
                    mt: 1,
                    p: 1,
                    borderRadius: 3,
                    border: "1px solid #ECEFFC",
                    bgcolor: "#FCFCFE",
                    transition: ".2s",

                    "&:hover": {
                      borderColor: "#D8DEFF",
                      boxShadow: "0 4px 12px rgba(76,82,178,.06)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <ForumOutlinedIcon
                      sx={{
                        fontSize: 18,
                        color: "#6C63FF",
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 14,
                        color: "#797979",
                        lineHeight: 1.5,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </Box>
              )}
            </Box>
            {/* Left Side */}
            <Box
              sx={{
                width: 78,
                display: "flex",
                position: "relative",
                flexShrink: 0,
              }}
            >
              {/* Date */}
              <Typography
                sx={{
                  fontSize: 11,
                  color: "#8A90A8",
                  lineHeight: 1.5,
                  mx: 1,
                }}
              >
                {item.date}
              </Typography>
              {/* Dot + Line */}
              <Box
                sx={{
                  width: 14,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mr: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    border: `2px solid ${item.color}`,
                    zIndex: 2,
                  }}
                />

                {index !== items.length - 1 && (
                  <Box
                    sx={{
                      width: 2,
                      flex: 1,
                      mt: 0.5,
                      bgcolor: "#E5E9F5",
                      minHeight: 70,
                    }}
                  />
                )}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Paper>
  )

}

export default Timeline;