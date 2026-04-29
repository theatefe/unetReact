import React from 'react';
// API **************************************************
import GetWorkOrderApi from '../../../api/WorkOrder/GetOne';
import UpdateStatusWorkOrderTaskApi from '../../../api/WorkOrderTask/UpdateStatus';
import SubmitWorkOrderTaskModal from '../../../ui/modals/WorkOrderTask/DoneWorkOrderTaskModal';
// TOAST *******************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  Divider,
  Grid,
  IconButton,
  Card,
  CardContent,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';
import Button from '@mui/material/Button';
// MUi Icon **************************************************
import {
  Autorenew,
  DoNotDisturbOnRounded,
  CheckRounded,
  BlockRounded,
} from "@mui/icons-material";
import {
  PrecisionManufacturingRounded,
  SettingsSuggestRounded,
  QrCodeRounded,
  FmdGoodRounded,
  LocationOnRounded,
  AccountTreeRounded,
  EventAvailableRounded,
  AccessTimeRounded,
  TimelapseRounded,
  CheckCircleRounded,
  PaidRounded,
  AttachMoneyRounded
} from "@mui/icons-material";
// OTHER *******************************************************
import {
  jalaliDateWithTime,
} from '../../../helpers/convertDate.helper';
// redux seters ************************************************

const DetailWorkOrderModal = (props) => {
  const { token, id, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [data, setData] = React.useState(null);
  const [tasks, setTasks] = React.useState([]);
  const [selectedTask, setSelectedTask] = React.useState();
  const [openSubmitModal, setOpenSubmitModal] = React.useState(false);
  // GET WorkOrder ********************************************
  const getWorkOrder = async () => {
    if (id) {
      try {
        const workOrder = await GetWorkOrderApi(token, id);
        if (workOrder.status === 200) {
          const info = {
            actualCost: workOrder.data.actualCost || "",
            actualEnd: workOrder.data.actualEnd || "",
            actualStart: workOrder.data.actualStart || "",
            assetName: workOrder.data.asset ?? workOrder.data.asset.name,
            assetCode: workOrder.data.asset ?? workOrder.data.asset.assetCode,
            assetModel: workOrder.data.asset ?? workOrder.data.asset.model,
            assetsSerialNumber: workOrder.data.asset ?? workOrder.data.asset.serialNumber,
            closedAt: workOrder.data.closedAt || "",
            department: workOrder.data.departmentName || "",
            description: workOrder.data.description || "",
            downtimeMinutes: workOrder.data.downtimeMinutes || "",
            estimatedCost: workOrder.data.estimatedCost || "",
            location: workOrder.data.location ?? workOrder.data.location.name,
            plannedStart: workOrder.data.plannedStart,
            plannedEnd: workOrder.data.plannedEnd,
            priorityCode: workOrder.data.priorityCode,
            site: workOrder.data.site ?? workOrder.data.site.name,
            statusName: workOrder.data.statusName,
            workOrderId: workOrder.data.workOrderId,
            createdAt: workOrder.data.createdAt || "",
          };
          setData(info);
          setTasks(workOrder.data.workOrderTasks);
        } else {
          toast.ErrorNotify(workOrder.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading workOrder:", error);
        setOpenModal(false);
      }
    }
  }
  // HANDLE SKIPPED TASK ***********************************
  const handleSkippedTask = async (task: any) => {
    const body = {
      "workOrderId": id,
      "templateId": task.templateId,
      "description": task.description,
      "sequenceNumber": task.sequenceNumber,
      "isChecklist": true,
      "taskStatusCode": "Skipped",
      "estimatedCost": 0
    }
    const skipped = await UpdateStatusWorkOrderTaskApi(token, task.taskId, body);
    if (skipped.status === 204) {
      toast.SuccessNotify("وضعیت تسک با موفقیت بروزرسانی شد");
      setSending(false);
      getWorkOrder();
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setData(null);
    setOpenModal(false);
  };
  // HANDLE CLOSE DONE MODAL *******************************
  const handleCloseDoneModal = () => {
    setOpenSubmitModal(false);
    getWorkOrder();
  };
  // HANDLE SUBMIT TASK *************************************
  const openSubmitTaskModal = (task: any) => {
    setSelectedTask(task);
    setOpenSubmitModal(true);
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getWorkOrder();
  }, [id]);
  // RETURN **************************************************
  const formatDate = (value) =>
    value ? new Date(value).toLocaleString("fa-IR") : "—";
  const SoftIcon = ({ icon, color }) => (
    <Box
      sx={{
        width: 23,
        height: 23,
        borderRadius: "10px",
        background: `${color}15`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {React.cloneElement(icon, { sx: { fontSize: 18, color } })}
    </Box>
  );
  const InfoBlock = ({ label, value, icon, color }) => (
    <Box
      sx={{
        p: 0,
        borderRadius: 3,
        border: "1px solid rgba(0,0,0,0.04)",
        background: "#fafafa",
        transition: "0.2s",
        height: "100%",
        "&:hover": {
          background: "#f5f5f5",
          borderColor: "rgba(0,0,0,0.08)",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1 }}>
        <SoftIcon icon={icon} color={color} />
        <Typography sx={{ fontSize: 13, fontWeight: 600, color: "text.secondary" }}>
          {label}
        </Typography>
      </Box>

      <Typography sx={{ fontSize: 14, fontWeight: 600, mx: 1 }}>
        {value || "—"}
      </Typography>
    </Box>
  );
  const Section = ({ title, icon, color, children }) => (
    <Box
      sx={{
        p: 0,
        borderRadius: 3,
        background: "white",
        boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
        border: "1px solid rgba(0,0,0,0.04)",
        height: 270, // ارتفاع ثابت کارت
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: 2,
          pt: 2,
          pb: 1.5,
          borderBottom: "1px solid rgba(0,0,0,0.06)",
          flexShrink: 0,
        }}
      >
        <SoftIcon icon={icon} color={color} />

        <Typography sx={{ fontSize: 17, fontWeight: 700 }}>
          {title}
        </Typography>
      </Box>

      {/* Content */}
      <Box
        sx={{
          p: 2,
          flex: 1,
          overflow: "auto",
        }}
      >
        {children}
      </Box>
    </Box>
  );

  return data ? (
    <Dialog
      open={openModal}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          p: 1,
          boxShadow: 8,
          background: "linear-gradient(to bottom, #fdfdfd, #f5f5f5)", // Lighter background
        },
      }}
    >
      <SubmitWorkOrderTaskModal
        list={getWorkOrder}
        token={token}
        task={selectedTask}
        workOrderId={id}
        openModal={openSubmitModal}
        setOpenModal={handleCloseDoneModal}
      />
      {/* Header */}
      <DialogTitle
        sx={{
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: '1.3rem',
        }}
      >
        جزئیات دستورکار :: {`${data.description}`}
        <IconButton onClick={handleCancel}>
          <CloseIcon sx={{ fontSize: '1.5rem' }} />
        </IconButton>
      </DialogTitle>

      <Divider />

      <DialogContent>
        <Grid container spacing={1}>

          {/* ASSET INFO */}
          <Grid item xs={4}>
            <Section
              title="اطلاعات تجهیز"
              icon={<PrecisionManufacturingRounded />}
              color="#e07e1c"
            >
              <Grid container spacing={0.5} >
                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="نام تجهیز"
                    value={data.assetName?.name}
                    icon={<PrecisionManufacturingRounded />}
                    color="#384172"
                  />
                </Grid>

                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="مدل"
                    value={data.assetModel?.model}
                    icon={<SettingsSuggestRounded />}
                    color="#6c7ae0"
                  />
                </Grid>

                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="سریال"
                    value={
                      data.assetsSerialNumber?.assetId ||
                      data.assetsSerialNumber?.model
                    }
                    icon={<QrCodeRounded />}
                    color="#333"
                  />
                </Grid>
              </Grid>
            </Section>
          </Grid>

          {/* LOCATION */}
          <Grid item xs={4}>
            <Section
              title="موقعیت"
              icon={<FmdGoodRounded />}
              color="#833f00"
            >
              <Grid container spacing={0.5}>
                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="سایت"
                    value={data.site?.name}
                    icon={<FmdGoodRounded />}
                    color="#677272"
                  />
                </Grid>

                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="موقعیت"
                    value={data.location?.name}
                    icon={<LocationOnRounded />}
                    color="#5e8ad6"
                  />
                </Grid>

                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="واحد"
                    value={data.department}
                    icon={<AccountTreeRounded />}
                    color="#7c5ed6"
                  />
                </Grid>
              </Grid>
            </Section>
          </Grid>
          {/* COST */}
          <Grid item xs={4}>
            <Section
              title="هزینه‌ها"
              icon={<PaidRounded />}
              color="#e9b34f"
            >
              <Grid container spacing={0.5}>
                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="هزینه واقعی"
                    value={
                      data.actualCost !== null && data.actualCost !== undefined
                        ? `${data.actualCost.toLocaleString()} نفر/ساعت`
                        : "—"
                    }
                    icon={<PaidRounded />}
                    color="#104d80"
                  />
                </Grid>

                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="هزینه تخمینی"
                    value={
                      data.estimatedCost
                        ? `${Number(data.estimatedCost).toLocaleString()} ریال`
                        : "—"
                    }
                    icon={<AttachMoneyRounded />}
                    color="#2eb85c"
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="مدت ازکارافتادگی"
                    value={`${data.downtimeMinutes || 0} دقیقه`}
                    icon={<TimelapseRounded />}
                    color="#a11a1a"
                  />
                </Grid>
              </Grid>
            </Section>
          </Grid>

          {/* TIME */}
          <Grid item xs={12}>
            <Section
              title="زمان‌بندی"
              icon={<EventAvailableRounded />}
              color="#1d4675"
            >
              <Grid container spacing={0.5}>
                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="شروع و پایان برنامه‌ریزی‌شده"
                    value={`${formatDate(data.plannedStart)} — ${formatDate(
                      data.plannedEnd
                    )}`}
                    icon={<EventAvailableRounded />}
                    color="#b8af3c"
                  />
                </Grid>

                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="شروع و پایان واقعی"
                    value={`${formatDate(data.actualStart)} — ${formatDate(
                      data.actualEnd
                    )}`}
                    icon={<AccessTimeRounded />}
                    color="#6a6a6a"
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <InfoBlock
                    label="بسته شده در"
                    value={formatDate(data.closedAt)}
                    icon={<CheckCircleRounded />}
                    color="#4caf50"
                  />
                </Grid>
              </Grid>
            </Section>
          </Grid>
        </Grid>
        {tasks ? (
          <>
            <Divider sx={{ fontSize: '1.3rem', my: '15px' }}>لیست وظایف</Divider>
            <Grid container sx={{ alignItems: 'center' }} >
              {/* COLUMN 1 */}
              <Grid item xs={12} md={12}>
                {/* CARD: ASSET INFO */}
                {tasks && tasks.map((task) => (
                  <Card
                    sx={{
                      mb: 2,
                      borderRadius: 3,
                      boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                      p: 2,
                      transition: "0.25s",
                      "&:hover": { boxShadow: "0 6px 22px rgba(0,0,0,0.12)" },
                      background: "#fff",
                    }}
                  >
                    <CardContent sx={{ p: "0 !important" }}>
                      {/* Header */}
                      <Box display="flex" alignItems="center" mb={2}>
                        {task.taskStatusCode === "InProgress" ? (
                          <Autorenew
                            color="info"
                            sx={{ fontSize: 28, mr: 1.5, animation: "spin 2s linear infinite" }}
                          />
                        ) : task.taskStatusCode === "Done" ? (
                          <CheckCircleRounded color="success" sx={{ fontSize: 28, mr: 1.5 }} />
                        ) : (
                          <DoNotDisturbOnRounded color="error" sx={{ fontSize: 28, mr: 1.5 }} />
                        )}

                        <Typography variant="h6" fontWeight={600} sx={{ flexGrow: 1 }}>
                          {task.templateName}
                        </Typography>
                      </Box>

                      {/* Body */}
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={8}>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontWeight: 500, mb: 0.5 }}
                          >
                            توضیحات
                          </Typography>

                          <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                            {data.description || "—"}
                          </Typography>
                        </Grid>

                        {/* Actions */}
                        <Grid
                          item
                          xs={12}
                          sm={4}
                          display="flex"
                          justifyContent="flex-end"
                          alignItems="flex-end"
                          gap={1.5}
                        >
                          <Button
                            size="small"
                            color="success"
                            variant="contained"
                            startIcon={<CheckRounded />}
                            onClick={() => openSubmitTaskModal(task)}
                            sx={{
                              minWidth: 95,
                              borderRadius: 2,
                              textTransform: "none",
                              fontWeight: 500,
                            }}
                            disabled={task.taskStatusCode === "InProgress" ? false : true}
                          >
                            تایید
                          </Button>

                          <Button
                            size="small"
                            color="warning"
                            variant="contained"
                            startIcon={<BlockRounded />}
                            onClick={() => handleSkippedTask(task)}
                            sx={{
                              minWidth: 95,
                              borderRadius: 2,
                              textTransform: "none",
                              fontWeight: 500,
                            }}
                            disabled={task.taskStatusCode === "InProgress" ? false : true}
                          >
                            رد
                          </Button>
                        </Grid>
                      </Grid>
                    </CardContent>

                    {/* Animation Keyframes */}
                    <style>
                      {`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}
                    </style>
                  </Card>
                ))}
              </Grid>
            </Grid>
          </>
        ) : (<></>)}
      </DialogContent>
    </Dialog>
  ) : (<></>);
};
export default DetailWorkOrderModal;
