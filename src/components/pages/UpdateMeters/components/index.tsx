import React from "react";
import {
  Box,
  Chip,
  Divider,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";

interface TaskItem {
  id: number;
  title: string;
  assignee: string;
  deadline: string;
  status: React.ReactNode;
}

interface Props {
  items: TaskItem[];
}

const TaskListCard = ({ items }: Props) => {
  return (
    <Paper
      elevation={0}
      sx={{
        mt: 1,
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
            <CheckBoxOutlinedIcon fontSize="small" />
          </Box>

          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 600,
              color: "#25254F",
            }}
          >
            وظایف
          </Typography>
        </Stack>
        <Typography
          sx={{
            fontSize: 14,
            fontWeight: 500,
            color: "#7B8198",
          }}
        >
          {items.length} وظیفه
        </Typography>
      </Box>
      <Divider />

      {/* Table */}

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ p: 2, bgcolor: 'rgba(174, 163, 204, 0.062)' }}>
              <TableCell align="left">
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    color: "#000000",
                  }}
                >
                  عنوان وظیفه
                </Typography>
              </TableCell>

              <TableCell align="center">
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    color: "#000000",
                  }}
                >
                  مسئول
                </Typography>
              </TableCell>

              <TableCell align="center">
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    color: "#000000",
                  }}
                >
                  مهلت انجام
                </Typography>
              </TableCell>

              <TableCell align="center">
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    color: "#000000",
                  }}
                >
                  وضعیت
                </Typography>
              </TableCell>

              <TableCell align="center">
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    color: "#000000",
                  }}
                >
                  عملیات
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items.map((item) => (
              <TableRow
                key={item.id}
                hover
                sx={{
                  "& td": {
                    borderBottom:
                      "1px solid #F4F6FB",
                  },
                }}
              >
                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: "#7C6AF2",
                      }}
                    />

                    <Typography
                      fontSize={14}
                    >
                      {item.title}
                    </Typography>
                  </Box>
                </TableCell>

                <TableCell align="center">
                  <Typography
                    fontSize={14}
                  >
                    {item.assignee}
                  </Typography>
                </TableCell>

                <TableCell align="center">
                  <Typography
                    fontSize={14}
                  >
                    {item.deadline}
                  </Typography>
                </TableCell>

                <TableCell align="center">
                  <Typography
                    fontSize={14}
                  >
                    {item.status}
                  </Typography>
                </TableCell>

                <TableCell align="center">
                  <IconButton
                    size="small"
                    sx={{ mr: .5 }}
                  >
                    <VisibilityOutlinedIcon
                      fontSize="small"
                    />
                  </IconButton>

                  <IconButton size="small">
                    <MoreVertRoundedIcon
                      fontSize="small"
                    />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
export default TaskListCard;