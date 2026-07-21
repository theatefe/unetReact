import React from "react";
import {
  Box,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import AttachFileRoundedIcon from "@mui/icons-material/AttachFileRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import ImageRoundedIcon from "@mui/icons-material/ImageRounded";

interface AttachmentItem {
  id: number;
  name: string;
  size: string;
  type: string;
}

interface AttachmentsCardProps {
  attachments: AttachmentItem[];
}

const getFileStyle = (type: AttachmentItem["type"]) => {
  switch (type) {
    case "pdf":
      return {
        bg: "#FFF1F1",
        color: "#EF4444",
        label: "PDF",
      };
    case "image":
      return {
        bg: "#EEF2FF",
        color: "#4F46E5",
        icon: <ImageRoundedIcon fontSize="small" />,
      };
    case "excel":
      return {
        bg: "#ECFDF5",
        color: "#16A34A",
        label: "XLS",
      };
    default:
      return {
        bg: "#F3F4F6",
        color: "#6B7280",
        label: "FILE",
      };
  }
};

const AttachmentsCard = ({ attachments }: AttachmentsCardProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        mt: 1,
        borderRadius: 2,
        border: "1px solid #E7EAF7",
        overflow: "hidden",
        bgcolor: "#fff",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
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
            <AttachFileRoundedIcon />
          </Box>

          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
              color: "#25254F",
            }}
          >
            پیوست‌ها
          </Typography>
        </Stack>

        <Typography
          sx={{
            fontWeight: 500,
            color: "#7B8198",
            fontSize: 14,
          }}
        >
          {attachments.length} فایل
        </Typography>
      </Box>

      {/* Files */}
      <Box sx={{ p: 2 }}>
        <Grid container spacing={2}>
          {attachments.map((file) => {
            const style = getFileStyle(file.type);
            return (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={file.id}
              >
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    border: "1px solid #EEF2F8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transition: ".2s",

                    "&:hover": {
                      borderColor: "#D6DCFF",
                      boxShadow: "0 4px 14px rgba(76,82,178,.06)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: 2.5,
                        bgcolor: style.bg,
                        color: style.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: 11,
                      }}
                    >
                      {style.icon || style.label}
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#25254F",
                          lineHeight: 1.5,
                        }}
                      >
                        {file.name}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.3,
                          fontSize: 11,
                          color: "#8A90A8",
                        }}
                      >
                        {file.size}
                      </Typography>
                    </Box>
                  </Box>

                  <IconButton size="small">
                    <DownloadRoundedIcon
                      sx={{
                        color: "#A0A6BC",
                        fontSize: 18,
                      }}
                    />
                  </IconButton>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Paper>
  );
};

export default AttachmentsCard;