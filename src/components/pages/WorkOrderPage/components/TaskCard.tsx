import React from 'react';
import {
  Box,
  Divider,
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
// MUI ICON ***********************************************************
import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import CheckRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseRoundedIcon from "@mui/icons-material/CancelRounded";
// UI ****************************************************************
import AprroveTaskModal from '../../../ui/modals/WorkOrderTask/ApproveWorkOrderTaskModal';
import RejectTaskModal from '../../../ui/modals/WorkOrderTask/RejectWorkOrderTaskModal';

const TaskListCard = ({ token, items }) => {
  // USE STATES **********************
  const [approveModal, setApproveModal] = React.useState(false);
  const [rejectModal, setRejectModal] = React.useState(false);
  const [selectedTask, setSelectedTask] = React.useState(false);
  // HANDLE APPROVE FUNCTION *********
  const handleApprove = (item: any) => {
    setApproveModal(true);
    setSelectedTask(item);
  }
  // HANDLE REJECT FUNCTION **********
  const handleReject = (item: any) => {
    setRejectModal(true);
    setSelectedTask(item);
  }
  // RETURN **************************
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
                      {item?.templateName}
                    </Typography>
                  </Box>
                </TableCell>

                <TableCell align="center">
                  <Typography
                    fontSize={14}
                  >
                    {item.taskStatusCode}
                  </Typography>
                </TableCell>

                <TableCell align="center">
                  <Stack direction="row" spacing={1} justifyContent="center">
                    <CheckRoundedIcon
                      onClick={() => handleApprove(item)}
                      sx={{
                        fontSize: 19,
                        color: "success.main",
                        cursor: "pointer",
                        transition: ".2s",
                        "&:hover": {
                          transform: "scale(1.15)",
                        },
                      }}
                    />

                    <CloseRoundedIcon
                      onClick={() => handleReject(item)}
                      sx={{
                        fontSize: 19,
                        color: "error.main",
                        cursor: "pointer",
                        transition: ".2s",
                        "&:hover": {
                          transform: "scale(1.15)",
                        },
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <AprroveTaskModal
        token={token}
        task={selectedTask}
        openModal={approveModal}
        setOpenModal={setApproveModal}
        list={items}
      />
      <RejectTaskModal
        token={token}
        task={selectedTask}
        openModal={rejectModal}
        setOpenModal={setRejectModal}
        list={items}
      />
    </Paper>
  );
}
export default TaskListCard;