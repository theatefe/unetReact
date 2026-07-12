import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetWorkOrderApi from '../../api/WorkOrder/GetOne';
import GetWorkflowOrderApi from '../../api/WorkOrderAssignment/Workflow';
import UpdateStatusWorkOrderTaskApi from '../../api/WorkOrderTask/UpdateStatus';
import WorkOrderAssignmentSeenApi from '../../api/WorkOrderAssignment/seenOne';
// MUI **************************************************
import {
  Box,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  Paper,
  Chip,
} from "@mui/material";
// MUi Icon **************************************************
import {
  BlockRounded,
  EventAvailableRounded,
  CheckRounded,
  CheckCircleRounded,
  DoNotDisturbOnRounded,
  Autorenew,
  InfoOutlined,
  CycloneOutlined,
} from "@mui/icons-material";
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// MUi Icon **************************************************
import IconStart from '../../ui/icon/IconPlayCircle';
import IconReturn from '../../ui/icon/IconRestore';
import IconForward from '../../ui/icon/IconArrowForward';
import IconFinish from '../../ui/icon/IconLogout';
import IconAiAnalize from '../../ui/icon/IconStar';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// MODALS ******************************************************
import ForwardWorkOrderModal from '../../ui/modals/workOrderAssignment/ForwardWorkOrderModal';
import StartWorkOrderModal from '../../ui/modals/workOrderAssignment/StartWorkOrderModal';
import FinishWorkOrderModal from '../../ui/modals/workOrderAssignment/FinishWorkOrderModal';
import ReturnWorkOrderModal from '../../ui/modals/workOrderAssignment/ReturnWorkOrderModal';
import AnalizeWorkOrderModal from '../../ui/modals/workOrderAssignment/AiAnalizeWorkOrderModal';
// GENERATE TABLE ***********************************************

const WorkOrderPage = () => {
  // PARAMS ********************************************************
  const { id, assignmentId } = useParams();
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  const [iscreator, setIscreator] = React.useState(false);
  // STATE *********************************************************
  const [isLoaded, setIsloaded] = React.useState(false);
  const [data, setData] = React.useState(null);
  const [tasks, setTasks] = React.useState([]);
  const [workflow, setWorkflow] = React.useState([]);
  // modal *********************************************************
  const [analizeModal, setAnalyzeModal] = React.useState(false);
  const [forwardModal, setForwardModal] = React.useState(false);
  const [assignModal, setAssignModal] = React.useState(false);
  const [startModal, setStartModal] = React.useState(false);
  const [finishModal, setFinishModal] = React.useState(false);
  const [returnModal, setReturnModal] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [selectedTask, setSelectedTask] = React.useState();
  const [openSubmitModal, setOpenSubmitModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // GET WorkOrder ********************************************
  const getWorkOrder = async () => {
    if (id) {
      try {
        const workOrder = await GetWorkOrderApi(token, id);
        if (workOrder.status === 200) {
          setData(workOrder.data);
          setTasks(workOrder.data.workOrderTasks);
          if (workOrder?.data?.assignedByUserId == auth.userInfo.id) {
            setIscreator(true)
          }
        } else {
          toast.ErrorNotify(workOrder.data.error);
        }
      } catch (error) {
        console.error("Error loading workOrder:", error);
      }
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  }
  // GET Workflow ********************************************
  const getWorkflowOrder = async () => {
    if (id) {
      try {
        const workFlow = await GetWorkflowOrderApi(token, id);
        if (workFlow.status === 200) {
          setWorkflow(workFlow.data);
        } else {
          toast.ErrorNotify(workFlow.data.error);
        }
      } catch (error) {
        console.error("Error loading workFlow:", error);
      }
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  }
  // HANDLE SUBMIT TASK *************************************
  const openSubmitTaskModal = (task: any) => {
    setSelectedTask(task);
    setOpenSubmitModal(true);
  }
  // open tasks modal  ******************************************
  const openAiModal = () => {
    setAnalyzeModal(true);
  };
  // open forward modal  *****************************************
  const openForwardModal = () => {
    setForwardModal(true);
  };
  // open assign modal  *****************************************
  const openAssignModal = () => {
    setAssignModal(true);
  };
  // open start modal  *****************************************
  const openStartModal = () => {
    setStartModal(true);
  };
  // open finish modal  *****************************************
  const openFinishModal = () => {
    setFinishModal(true);
  };
  // open return modal  *****************************************
  const openReturnModal = () => {
    setReturnModal(true);
  };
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
  // close modal ************************************************
  const closeModals = () => {
    setForwardModal(false);
    setAssignModal(false);
    setStartModal(false);
    setFinishModal(false);
    setReturnModal(false);
    setAnalyzeModal(false);
  };
  // formData time ***********************************************
  const formatDateTime = (dateString: string) => {
    return new Intl.DateTimeFormat("fa-IR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(dateString));
  };
  // Seen Workorder ************************************************
  const seenWorkOrder = async () => {
    if (assignmentId) {
      await WorkOrderAssignmentSeenApi(token, assignmentId);
    }
  }
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - WorkOrder Detail',
        description: 'WorkOrder Detail Page',
      }),
    );
    getWorkOrder();
    getWorkflowOrder();
    seenWorkOrder();
  }, []);
  // RETURN **********************************************************
  return (
    <Box sx={{ flexGrow: 1 }}>
      <div className="flex flex-col h-full">
        <div className="flex-grow flex items-center justify-center mt-3">
          {isLoaded ? <div className="w-full rounded bg-white shadow rounded border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
            <Grid container sx={{ alignItems: 'center' }} >
              {/* HEADER */}
              <Grid item xs={12} md={12}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    background:
                      "linear-gradient(90deg, #3f3f8c 0%, #3f3f8c 100%)",
                    color: "#fff",
                  }}
                >
                  <Grid container alignItems="center" justifyContent="space-between">
                    <Grid item>
                      <Typography variant="h5" fontWeight={700}>
                        {data?.title} {" / "} {data?.woNumber}
                      </Typography>
                    </Grid>
                    <Grid item>
                      <Chip
                        label={data?.statusName}
                        sx={{ fontWeight: 600, ml: 15, color: 'white', border: 0.5, borderColor: 'white' }}
                      />
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
              {/* COST */}
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Box sx={{ py: 3, px: 2 }}>
                    {/* Header */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 2,
                        mb: 3,
                        pb: 2,
                        borderBottom: "1px solid #e0e0e0",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <InfoOutlined sx={{ color: "#1d4675", fontSize: 20 }} />
                        <Typography sx={{ fontWeight: 700, fontSize: 16 }} title={"شماره درخواست"}>
                          جزئیات دستورکار
                        </Typography>
                      </Box>
                      {!iscreator ? (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          {permissions.includes('WorkOrders.userWorkOrderAssign') && (
                            <Button
                              variant="contained"
                              size="small"
                              sx={{
                                borderRadius: 1.5,
                                textTransform: 'none',
                                fontWeight: 600,
                                backgroundColor: '#e67e09',
                                '&:hover': {
                                  backgroundColor: '#e67e09',
                                }
                              }}
                              startIcon={<IconAiAnalize />}
                              onClick={() => openAiModal()}
                            >
                              تحلیل هوشمند
                            </Button>
                          )}
                          {permissions.includes('WorkOrders.userWorkOrderForward') && (
                            <Button
                              variant="contained"
                              size="small"
                              sx={{
                                borderRadius: 1.5,
                                textTransform: 'none',
                                fontWeight: 600,
                                backgroundColor: '#0dbad1',
                                '&:hover': {
                                  backgroundColor: '#0dbad1',
                                }
                              }}
                              startIcon={<IconForward />}
                              onClick={() => openForwardModal()}
                            >
                              ارجاع
                            </Button>)}
                          {permissions.includes('WorkOrders.userWorkOrderStart') &&
                            (data?.statusName === "Pending" ||
                              data?.statusName === "InProgress") && (
                              <Button
                                variant="contained"
                                size="small"
                                sx={{
                                  borderRadius: 1.5,
                                  textTransform: 'none',
                                  fontWeight: 600,
                                  backgroundColor: '#078540',
                                  '&:hover': {
                                    backgroundColor: '#078540',
                                  }
                                }}
                                onClick={() =>
                                  data?.statusName === "Pending"
                                    ? openStartModal()
                                    : openFinishModal()
                                }
                                startIcon={
                                  data?.statusName === "Pending"
                                    ? <IconStart />
                                    : <IconFinish />
                                }
                              >
                                {data?.statusName === "Pending"
                                  ? "شروع فرآیند"
                                  : "تکمیل کار"}
                              </Button>
                            )}
                          {permissions.includes('WorkOrders.userWorkOrderReturnToParent') && (
                            <Button
                              variant="contained"
                              size="small"
                              sx={{
                                borderRadius: 1.5,
                                textTransform: 'none',
                                fontWeight: 600,
                                backgroundColor: '#af2d2d',
                                '&:hover': {
                                  backgroundColor: '#af2d2d',
                                }
                              }}
                              onClick={() => openReturnModal()}
                              startIcon={<IconReturn />}
                            >
                              رد درخواست
                            </Button>
                          )}
                        </Box>
                      ) : (<></>)}
                    </Box>
                    {/* Content - Infoboxes */}
                    <Grid item xs={12} sm={6} md={12} >
                      <Box sx={{ display: "flex", flexDirection: "column", mb: 2 }}>
                        <Typography
                          sx={{
                            fontSize: 12,
                            color: "text.secondary",
                            mb: 0.5,
                          }}
                        >
                          توضیحات :
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 700,
                            color: "text.primary",
                          }}
                        >
                          {data?.description || "—"}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid container spacing={2}>
                      {[
                        { label: "تجهیز", value: data?.asset?.name },
                        { label: "مدل", value: data?.asset?.model },
                        { label: "شماره سریال", value: data?.asset?.serialNumber },
                        { label: "لوکیشن", value: data?.location?.name },
                        { label: "سایت", value: data?.site?.name },
                        { label: "مجموعه", value: data?.collection?.name },
                        { label: "ثبت درخواست", value: data?.createdAt },
                        { label: "از زمان درخواستی", value: data?.plannedStart },
                        { label: "تا", value: data?.plannedEnd },
                      ].map((item, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                          <Box sx={{ display: "flex", flexDirection: "column", mb: 2 }}>
                            <Typography
                              sx={{
                                fontSize: 12,
                                color: "text.secondary",
                                mb: 0.5,
                              }}
                            >
                              {item.label}
                            </Typography>

                            <Typography
                              sx={{
                                fontSize: 14,
                                fontWeight: 700,
                                color: "text.primary",
                              }}
                            >
                              {item.value || "—"}
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                  {data?.assignedByUserId !== auth?.userInfo?.id &&
                    permissions.includes('WorkOrderTasks.userWorkOrderTaskList') &&
                    tasks && tasks.map((task) => (
                      <Box sx={{ py: 3, px: 2 }}>
                        {/* Header */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                            mb: 3,
                            pb: 2,
                            borderBottom: "1px solid #e0e0e0",
                          }}
                        >
                          <EventAvailableRounded sx={{ color: "#1d4675", fontSize: 20 }} />
                          <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
                            لیست وظایف
                          </Typography>
                        </Box>
                        {/* Content - Infoboxes */}
                        <Grid item xs={12} md={12}>
                          {/* CARD: ASSET INFO */}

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
                                    sx={{ fontSize: 24, mr: 1.5, animation: "spin 2s linear infinite" }}
                                  />
                                ) : task.taskStatusCode === "Done" ? (
                                  <CheckCircleRounded color="success" sx={{ fontSize: 24, mr: 1.5 }} />
                                ) : (
                                  <DoNotDisturbOnRounded color="error" sx={{ fontSize: 24, mr: 1.5 }} />
                                )}
                                <Typography
                                  sx={{
                                    fontSize: 14,
                                    fontWeight: 500,
                                    color: "text.dark",
                                  }}
                                >
                                  {task.templateName || "—"}
                                </Typography>
                              </Box>

                              {/* Body */}
                              <Grid container spacing={2}>
                                <Grid item xs={12} sm={8}>
                                  <Typography variant="body1" sx={{ lineHeight: 1, ml: 1 }}>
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
                        </Grid>
                      </Box>
                    ))}
                  {permissions.includes('WorkOrderAssignments.userWorkOrderAssignmentGetWorkflowById') &&
                    workflow && workflow.length > 0 ? (
                    <Box sx={{ py: 3, px: 2 }}>
                      {/* Header */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          mb: 3,
                          pb: 2, // فاصله از خط جداکنندهdescription
                          borderBottom: "1px solid #e0e0e0", // خط جداکننده ظریف
                        }}
                      >
                        <CycloneOutlined sx={{ color: "#1d4675", fontSize: 20 }} />
                        <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
                          گردش دستورکار
                        </Typography>
                      </Box>
                      {/* Content - Infoboxes */}
                      <Grid item xs={12} md={12}>
                        {/* CARD: ASSET INFO */}
                        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                          <table className="min-w-full text-right text-sm">
                            <thead className="bg-gray-100 text-gray-700">
                              <tr>
                                <th className="px-5 py-3">دپارتمان</th>
                                <th className="px-5 py-3">تخصیص‌دهنده</th>
                                <th className="px-5 py-3">گیرنده</th>
                                <th className="px-5 py-3">زمان ارجاع</th>
                                <th className="px-5 py-3">توضیحات</th>
                              </tr>
                            </thead>
                            <tbody>
                              {workflow && workflow.map((item) => (
                                <tr key={item.assignmentId} className="border-t hover:bg-gray-50">
                                  <td className="px-5 py-3">{item.departmentName}</td>
                                  <td className="px-5 py-3">
                                    {item.assignedByUserName} {item.assignedByUserFamily}
                                  </td>
                                  <td className="px-5 py-3">
                                    {item.assigneeUserName} {item.assigneeUserFamily}
                                  </td>
                                  <td className="px-5 py-3">{formatDateTime(item.assignedAt)}</td>
                                  <td className="px-5 py-3">{item.comment ?? "-"}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </Grid>
                    </Box>
                  ) : (<></>)}
                </Grid>
              </Grid>
            </Grid>
          </div>
            : (<></>)
          }

        </div>
        <ForwardWorkOrderModal
          list={getWorkOrder}
          token={token}
          id={id}
          openModal={forwardModal}
          setOpenModal={closeModals}
        />
        <StartWorkOrderModal
          list={getWorkOrder}
          token={token}
          id={id}
          openModal={startModal}
          setOpenModal={closeModals}
        />
        <FinishWorkOrderModal
          list={getWorkOrder}
          token={token}
          id={id}
          openModal={finishModal}
          setOpenModal={closeModals}
        />
        <ReturnWorkOrderModal
          list={getWorkOrder}
          token={token}
          id={id}
          openModal={returnModal}
          setOpenModal={closeModals}
        />
        <AnalizeWorkOrderModal
          list={getWorkOrder}
          token={token}
          id={id}
          openModal={analizeModal}
          setOpenModal={closeModals}
        />
      </div>
    </Box>
  );
};
export default WorkOrderPage;