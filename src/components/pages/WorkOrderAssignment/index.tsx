import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetWorkOrderInboxApi from '../../api/WorkOrderAssignment/Inbox';
import GetWorkOrderAvrageScoreApi from '../../api/WorkOrder/GetWorkOrderAvrageScore';
// MUI **************************************************
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import { Chip, IconButton, Typography } from "@mui/material";
import { Badge} from "@mui/material";
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// MUi Icon **************************************************
import IconReject from '../../ui/icon/IconArrowBackward';
import IconInfo from '../../ui/icon/IconInfoCircle';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import RejectWorkOrderModal from '../../ui/modals/workOrderAssignment/RejectWorkOrderModal';
import AssignTaskModal from '../../ui/modals/WorkOrderTask/AssignWorkOrderTaskModal';
import AnalizeWorkOrderModal from '../../ui/modals/workOrderAssignment/AiAnalizeWorkOrderModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID *********************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'عنوان', 'تجهیز', 'دپارتمان', 'الویت', 'وضعیت', 'تاریخ ثبت'];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: "id",
    header: "ردیف",
    size: 40,
    Cell: ({ row }) => (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        {/* فضای ثابت برای بج */}
        <Box
          sx={{
            width: 10,
            height: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {!row.original.isSeen && (
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: "blueviolet",
                animation: "pulse 1.5s infinite",

                "@keyframes pulse": {
                  "0%": {
                    transform: "scale(1)",
                    opacity: 1,
                  },
                  "50%": {
                    transform: "scale(1.6)",
                    opacity: 0.3,
                  },
                  "100%": {
                    transform: "scale(1)",
                    opacity: 1,
                  },
                },
              }}
            />
          )}
        </Box>

        {/* شماره ردیف */}
        <Box
          component="span"
          sx={{
            width: 24,
            textAlign: "center",
            fontWeight: 600,
          }}
        >
          {row.original.id}
        </Box>
      </Box>
    ),
  },
  {
    accessorKey: "description",
    header: "عنوان درخواست",
    size: 200,
  },
  {
    accessorKey: 'assignedByUserName',
    header: 'کاربر تخصیص دهنده',
    size: 40,
  },
  {
    accessorKey: 'workOrderStatusName',
    header: 'وضعیت',
    size: 60,
  },
  {
    accessorKey: 'date',
    header: 'تاریخ ثبت',
    size: 60,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 260,
  },
];

const WorkOrderAssignmentList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const token = auth.token;
  const permissions = auth?.permissions?.global;
  const user = auth?.userInfo;
  // STATE *********************************************************
  const [selectedWorkOrderId, setSelectedWorkOrderId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [avScore, setAvScore] = React.useState(null);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [rejectModal, setRejectModal] = React.useState(false);
  const [tasksModal, setTasksModal] = React.useState(false);
  const [aiAnalizeModal, setAiAnalizeModal] = React.useState(false);
  const [workOrderName, setWorkOrderName] = React.useState(null);
  // QUERY *********************************************************
  // ***************************************************************
  // open reject modal  *****************************************
  const openRejectModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setRejectModal(true);
  };
  // close modal ************************************************
  const closeModals = () => {
    setSelectedWorkOrderId(null);
    setRejectModal(false);
    setTasksModal(false);
    setAiAnalizeModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('WorkOrders.userWorkOrderGetById') && {
      title: "مشاهده جزئیات",
      icon: <IconInfo />,
      color: "#1976d2",
      action: (item) => {
        navigate(`/workOrders/${item.workOrderId}/${item.workOrderAssignmentId}`);
      },
      visible: () => true,
    },
    permissions.includes('WorkOrders.userWorkOrderReject') && {
      title: "رد درخواست",
      icon: <IconReject />,
      color: "#d32f2f",
      action: (item) => openRejectModal(item.workOrderId),
      visible: (item) => ["New", "Pending"].includes(item?.workOrderStatusName),
    },
  ];
  // Status Style Map *********************************
  const statusStyles = {
    New: { text: "جدید", class: "bg-primary text-white" },
    Pending: { text: "درحال‌بررسی", class: "bg-warning text-dark" },
    InProgress: { text: "درحال انجام", class: "bg-info text-dark" },
    Completed: { text: "تکمیل شده", class: "bg-success text-white" },
    Closed: { text: "بسته‌شده", class: "bg-secondary text-white" },
    Rejected: { text: "رد شده", class: "bg-danger text-white" }
  };
  // Get WOrkOrder List ********************************
  const getWorkOrderList = async () => {
    const list = await GetWorkOrderInboxApi(token);
    if (list.status === 403) {
      setTimeout(() => {
        window.location.href = '/';
      }, 3400);
      toast.ErrorNotify('خطای دسترسی ! شما مجوز ورود به این بخش را ندارید');
      return;
    }
    if (list.status === 200) {
      const arr = list.data.map((item, index: number) => {
        const style = statusStyles[item?.workOrderStatusName];
        return {
          id: index + 1,
          isSeen: item.isSeen,
          description: item.title || "-",
          workOrderStatusName: (
            <span className={`badge px-2 py-1 rounded shadow-sm ${style?.class || "bg-dark text-white"}`}>
              {style?.text || "Unknown"}
            </span>
          ),
          assignedByUserName: item?.assignedByUserName,
          date: <Tooltip title={jalaliDateWithTime(item.createdAt)} arrow>
            <span>
              {jalaliDate(item.createdAt)}
            </span>
          </Tooltip>,
          option: (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                width: "100%",
              }}
            >
              {actions
                .filter((act) => act.visible(item))
                .map((act, index) => (
                  <Tooltip key={index} title={act.title} arrow>
                    <IconButton
                      size="small"
                      onClick={() => act.action(item)}
                      sx={{
                        width: 29,
                        height: 29,
                        borderRadius: 2.5,
                        color: act.color,
                        border: `1px solid ${act.color}33`,
                        bgcolor: `${act.color}11`,
                        transition: "0.2s",
                        "&:hover": {
                          bgcolor: act.color,
                          color: "#fff",
                          transform: "translateY(-2px)",
                          boxShadow: `0 6px 16px ${act.color}55`,
                        },
                      }}
                    >
                      {act.icon}
                    </IconButton>
                  </Tooltip>
                ))}
            </Box>
          ),
        }
      });
      setData(arr);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // Get WorkOrder Score Avrage ************************************
  const getWorkOredrAverageScore = async ()=> {
    const score = await GetWorkOrderAvrageScoreApi(token);
    if (score.status == 200) {
      setAvScore(score.data.averageScore);
    }
  }
  // USE EFFECT ****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - Inbox',
        description: 'WorkOrder Assignments Manage',
      }),
    );
    getWorkOrderList();
    getWorkOredrAverageScore();
  }, []);
  // RETURN ********************************************************
  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Box
        sx={{
          width: "100%",
          borderRadius: 3,
          border: "1px solid rgba(17,24,68,0.08)",
          backgroundColor: "rgba(255, 255, 255, 0.438)",
          backdropFilter: "blur(0px)",
          boxShadow: "0 10px 25px rgba(17,24,68,0.06)",
          p: 2,
        }}
      >
        {isLoaded ? (
          <>
            {/* HEADER */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
                mb: 2,
              }}
            >
              <Typography
                sx={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#111844",
                }}
              >
                مدیریت درخواست‌های دریافتی
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  px: 1.5,
                  py: 1,
                  borderRadius: "14px",
                  bgcolor: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.15)",
                  transition: "all .2s",
                }}
              >
                {/* رنگ با توجه به میزان درصد تغییر کند به زرد و قرمز */}
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "#22C55E",
                    boxShadow: "0 0 10px rgba(34,197,94,.5)",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#64748B",
                    fontWeight: 500,
                  }}
                >
                  رضایت کاربران از عملکرد شما :
                </Typography>

                <Typography
                  sx={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: "#000000",
                  }}
                >
                  {avScore > 0 ? `avScore +%` : ' دیتایی ثبت نشده است'}
                </Typography>
              </Box>
            </Box>

            {/* TABLE */}
            <Box sx={{ overflowX: "auto" }}>
              <NewDataGrid
                init={{
                  data,
                  columns,
                  header,
                }}
              />
            </Box>

            {/* MODALS */}
            <RejectWorkOrderModal
              list={getWorkOrderList}
              token={token}
              id={selectedWorkOrderId}
              openModal={rejectModal}
              setOpenModal={closeModals}
            />
            <AssignTaskModal
              list={getWorkOrderList}
              name={workOrderName}
              token={token}
              id={selectedWorkOrderId}
              openModal={tasksModal}
              setOpenModal={closeModals}
            />
            <AnalizeWorkOrderModal
              list={getWorkOrderList}
              name={workOrderName}
              token={token}
              id={selectedWorkOrderId}
              openModal={aiAnalizeModal}
              setOpenModal={closeModals}
            />
          </>
        ) : (
          <>
            {/* HEADER SKELETON */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 2,
                mb: 2,
              }}
            >
              <Skeleton
                animation="wave"
                variant="rounded"
                width="25%"
                height={40}
              />
            </Box>

            {/* TABLE SKELETON */}
            <Skeleton
              animation="wave"
              variant="rounded"
              width="100%"
              height={650}
            />
          </>
        )}
      </Box>
    </Box>
  );
};
export default WorkOrderAssignmentList;