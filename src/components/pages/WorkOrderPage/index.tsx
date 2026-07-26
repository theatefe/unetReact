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
  Chip,
} from "@mui/material";
// MUi Icon **************************************************
import {
  CalendarMonthRounded,
  PersonRounded,
  ApartmentRounded,
  PrecisionManufacturingRounded,
} from "@mui/icons-material";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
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
} from '../../helpers/convertDate.helper';
// MODALS ******************************************************
import ForwardWorkOrderModal from '../../ui/modals/workOrderAssignment/ForwardWorkOrderModal';
import StartWorkOrderModal from '../../ui/modals/workOrderAssignment/StartWorkOrderModal';
import FinishWorkOrderModal from '../../ui/modals/workOrderAssignment/FinishWorkOrderModal';
import ReturnWorkOrderModal from '../../ui/modals/workOrderAssignment/ReturnWorkOrderModal';
import AnalizeWorkOrderModal from '../../ui/modals/workOrderAssignment/AiAnalizeWorkOrderModal';
// GENERATE TABLE ***********************************************
import PageHero from './components/PageHero';
import SectionCard from './components/SectionCard';
import ActionToolbar from './components/ActionToolbar';
import TaskListCard from './components/TaskCard';
import PropertyGrid from './components/PropertyGrid';
import Timeline from './components/Timeline';
import ToolbarButton from './components/ToolbarButton';
import AttachmentsCard from './components/AttachmentCard';
const items = [
  {
    id: 1,
    title: "خاموش کردن کمپرسور و ایمن‌سازی",
    assignee: "علی رضایی",
    deadline: "1403/04/22",
    status: (
      <Chip
        label="تکمیل شده"
        variant="outlined"
        color="success"
        size="small"
      />
    ),
  },
  {
    id: 2,
    title: "تعویض فیلتر هوای ورودی",
    assignee: "مهدی احمدی",
    deadline: "1403/04/22",
    status: (
      <Chip
        label="در حال انجام"
        variant="outlined"
        color="primary"
        size="small"
      />
    ),
  },
  {
    id: 3,
    title: "بررسی عملکرد و ثبت نتیجه",
    assignee: "علی رضایی",
    deadline: "1403/04/23",
    status: (
      <Chip
        label="در انتظار"
        variant="outlined"
        color="warning"
        size="small"
      />
    ),
  },
];
const attachments = [
  {
    id: 1,
    name: "گزارش سرویس دوره‌ای",
    size: "2.4 MB",
    type: "excel",
  },
  {
    id: 2,
    name: "راهنمای تعویض فیلتر",
    size: "1.8 MB",
    type: "excel",
  },
  {
    id: 3,
    name: "چک لیست ایمنی",
    size: "0.9 MB",
    type: "excel",
  },
];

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
  const [workOrderInfo, setWorkOrderInfo] = React.useState([]);
  const [tasks, setTasks] = React.useState([]);
  const [workflowsData, setWorkflowsData] = React.useState([]);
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
          const data = workOrder.data;
          setData(data);
          setTasks(data.workOrderTasks);
          if (data?.assignedByUserId == auth.userInfo.id) {
            setIscreator(true)
          }
          // Get WorkOrder Info
          setWorkOrderInfo([
            { label: "شماره دستورکار", value: data.woNumber },
            { label: "درخواست‌دهنده", value: data.assignedByName + ' ' + data.assignedByFamily },
            { label: "دپارتمان", value: data.department?.name },
            { label: "سایت", value: data.site?.name },
            { label: "موقعیت", value: data.location?.name },
            { label: "تجهیز", value: data.asset?.name },
            { label: "نوع درخواست", value: data.typeName },
            {
              label: "اولویت",
              value: (
                <Chip
                  label={data.priorityCode}
                  size="small"
                  color="warning"
                  variant="outlined"
                />
              ),
            },
            {
              label: "وضعیت",
              value: (
                <Chip
                  label={data.statusName}
                  size="small"
                  color="success"
                />
              ),
            },
            { label: "شروع برنامه‌ریزی", value: jalaliDate(data.plannedStart) },
            { label: "پایان برنامه‌ریزی", value: jalaliDate(data.plannedEnd) },
          ]);
          // Get WorkOrderTasks
          if (data.workOrderTasks && data.workOrderTasks.length > 0) {
            // const list = data?.workOrderTasks.map((item) => {
            //   id: item.id,
            // })
          }
          // Get WOrkOredr Attachments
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
          const list = workFlow.data.map((item, index) => ({
            id: index + 1,
            title: `${item.assignedByUserName} ${item.assignedByUserFamily}`,
            description: item.comment,
            user: `${item.assigneeUserName} ${item.assigneeUserFamily}`,
            date: jalaliDate(item.assignedAt),
            icon: <PersonRoundedIcon />,
            color: "#4b1ca3",
          }));
          setWorkflowsData(list);
        } else {
          toast.ErrorNotify(workFlow.data);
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
        <div className="flex-grow mt-3">
          {isLoaded ? (
            <Box
              sx={{
                width: "100%",
                bgcolor: "#F7F9FC",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                }}
              >
                {/* ================= HERO ================= */}

                <PageHero
                  icon={<EditNoteOutlinedIcon sx={{ fontSize: 62 }} />}
                  title={data?.title}
                  subtitle={`WO-${data?.woNumber}`}
                  badges={[
                    {
                      label: data?.typeName == "CM" ? 'تعمیرات اصلاحی' : 'نگهداری پیشگیرانه',
                      bgColor: "#e6f6ff",
                      color: "#006ec8",
                    },
                    {
                      label: data?.priorityCode,
                      bgColor: "#FFF4E6",
                      color: "#C87400",
                    },
                    {
                      label: data?.statusName,
                      bgColor: "#E8F7EF",
                      color: "#0D8B4D",
                    },
                  ]}
                  infos={[
                    {
                      icon: <PrecisionManufacturingRounded />,
                      title: "تجهیز",
                      value: data?.asset?.name,
                    },
                    {
                      icon: <ApartmentRounded />,
                      title: "سایت",
                      value: data?.site?.name,
                    },
                    {
                      icon: <CalendarMonthRounded />,
                      title: "تاریخ ثبت",
                      value: jalaliDate(data?.createdAt),
                    },
                    {
                      icon: <PersonRounded />,
                      title: "ثبت کننده",
                      value: data?.assignedByName + ' ' + data?.assignedByFamily,
                    },
                  ]}
                />
                {/* ================= CONTENT ================= */}
                <Grid container spacing={2}>
                  <Grid item xs={12} lg={3}>
                    {/* ================= Property Grid ================= */}
                    <PropertyGrid
                      items={workOrderInfo}
                    >
                    </PropertyGrid>
                    {/* ================= TimeLine ================= */}
                    <Timeline items={workflowsData}>
                    </Timeline>
                  </Grid>
                  <Grid item xs={12} lg={9}>
                    {/* ================= TOOLBAR ================= */}
                    <ActionToolbar
                      title="عملیات دستورکار"
                      subtitle="عملیات قابل انجام روی این دستورکار"
                    >
                      {!iscreator &&
                        permissions.includes("WorkOrders.userWorkOrderAssign") && (
                          <ToolbarButton
                            icon={<IconAiAnalize />}
                            color="#F59E0B"
                            onClick={openAiModal}
                          >
                            تحلیل هوشمند
                          </ToolbarButton>
                        )}
                      {permissions.includes("WorkOrders.userWorkOrderForward") && (
                        <ToolbarButton
                          icon={<IconForward />}
                          color="#06B6D4"
                          onClick={openForwardModal}
                        >
                          ارجاع
                        </ToolbarButton>
                      )}
                      {permissions.includes("WorkOrders.userWorkOrderStart") &&
                        (data?.statusName === "Pending" ||
                          data?.statusName === "InProgress") && (
                          <ToolbarButton
                            icon={
                              data?.statusName === "Pending" ? (
                                <IconStart />
                              ) : (
                                <IconFinish />
                              )
                            }
                            color="#16A34A"
                            onClick={() =>
                              data?.statusName === "Pending"
                                ? openStartModal()
                                : openFinishModal()
                            }
                          >
                            {data?.statusName === "Pending"
                              ? "شروع فرآیند"
                              : "تکمیل کار"}
                          </ToolbarButton>
                        )}

                      {permissions.includes(
                        "WorkOrders.userWorkOrderReturnToParent"
                      ) && (
                          <ToolbarButton
                            icon={<IconReturn />}
                            color="#DC2626"
                            onClick={openReturnModal}
                          >
                            رد درخواست
                          </ToolbarButton>
                        )}
                    </ActionToolbar>
                    {/* ================= SectionCard ================= */}
                    <SectionCard
                      description={data?.description}
                    >
                    </SectionCard>
                    {/* ================= Task List ================= */}
                    <TaskListCard
                      items={items}>
                    </TaskListCard>
                    {/* ================= AttachmentCard ================= */}
                    <AttachmentsCard
                      attachments={attachments} >

                    </AttachmentsCard>

                  </Grid>
                </Grid>
              </Box>
            </Box>
          ) : null}
        </div>

        {/* مودال‌ها */}
        <ForwardWorkOrderModal
          list={getWorkOrder}
          token={token}
          id={id}
          departmentId={data?.departmentId}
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