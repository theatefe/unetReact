import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllWorkOrderApi from '../../api/WorkOrder/GetAll';
// MUI **************************************************
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import {
  Avatar, ButtonBase, Chip, IconButton, Paper, Stack, Typography
} from "@mui/material";
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// MUi Icon ***************************************************
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
import IconClose from '../../ui/icon/IconArchive';
import IconInfo from '../../ui/icon/IconInfoCircle';
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";
import FiberNewRoundedIcon from "@mui/icons-material/FiberNewRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateWorkOrderModal from '../../ui/modals/workOrder/CreateWorkOrderModal';
import DeleteWorkOrderModal from '../../ui/modals/workOrder/DeleteWorkOrderModal';
import CloseWorkOrderModal from '../../ui/modals/workOrder/CloseWorkOrderModal';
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
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'title',
    header: 'عنوان درخواست',
    size: 120,
  },
  {
    accessorKey: 'typeName',
    header: 'نوع درخواست',
    size: 60,
  },
  {
    accessorKey: 'department',
    header: 'ارسال‌شده به',
    size: 60,
  },
  {
    accessorKey: "statusLabel",
    header: "وضعیت",
    size: 60,
  },
  {
    accessorKey: 'timeStatus',
    header: 'روند پیگیری',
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
    size: 120,
  },
];


const WorkOrderList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [workOrderType, setWorkOrderType] = React.useState(null);
  const [selectedWorkOrderId, setSelectedWorkOrderId] = React.useState(null);
  const [allData, setAllData] = React.useState([]);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  const [archiveModal, setArchiveModal] = React.useState(false);
  const [tab, setTab] = React.useState("همه");
  // QUERY *********************************************************
  const tabs = [
    {
      id: "همه",
      label: "همه",
      color: "#2563EB",
      icon: <AppsRoundedIcon fontSize="small" />,
    },
    {
      id: "جدید",
      label: "جدید",
      color: "#06B6D4",
      icon: <FiberNewRoundedIcon fontSize="small" />,
    },
    {
      id: "در انتظار",
      label: "در انتظار",
      color: "#F59E0B",
      icon: <ScheduleRoundedIcon fontSize="small" />,
    },
    {
      id: "در حال انجام",
      label: "در حال انجام",
      color: "#3B82F6",
      icon: <EngineeringRoundedIcon fontSize="small" />,
    },
    {
      id: "تکمیل شده",
      label: "تکمیل شده",
      color: "#10B981",
      icon: <CheckCircleRoundedIcon fontSize="small" />,
    },
  ];
  // ***********************************************************
  // Status Style Map ******************************************
  const statusStyles = {
    New: { text: "جدید", class: "bg-primary text-white" },
    Pending: { text: "درحال‌بررسی", class: "bg-warning text-dark" },
    InProgress: { text: "درحال انجام", class: "bg-info text-dark" },
    Completed: { text: "تکمیل شده", class: "bg-success text-white" },
    Closed: { text: "بسته شده", class: "bg-secondary text-white" },
    Rejected: { text: "رد شده", class: "bg-danger text-white" }
  };
  // open delete modal *****************************************
  const openDeleteModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setDeleteModal(true);
  };
  // open edit modal *******************************************
  const openEditModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setModal(true);
  };
  // open close modal  *****************************************
  const openCloseModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setArchiveModal(true);
  };
  // close modal ***********************************************
  const closeModals = () => {
    setSelectedWorkOrderId(null);
    setArchiveModal(false);
    setDeleteModal(false);
    setModal(false);
  };
  // BUtton list Option ****************************************
  const actions = [
    permissions.includes('WorkOrders.userWorkOrderGetById') && {
      title: "جزئیات درخواست",
      icon: <IconInfo />,
      color: "#00a2ff",
      action: (item) => {
        navigate(`/workOrders/${item.workOrderId}`);
      },
      visible: () => true,
    },
    permissions.includes('WorkOrders.userWorkOrderClose') && {
      title: "بستن درخواست",
      icon: <IconClose />,
      color: "#4533b1",
      action: (item) => openCloseModal(item.workOrderId),
      // visible: (item) => ["Completed", "Rejected"].includes(item?.statusName),
      visible: (item) => item?.statusName === "جدید",
    },
    permissions.includes('WorkOrders.userWorkOrderUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item.workOrderId),
      visible: (item) => item?.statusName === "جدید",
    },
    permissions.includes('WorkOrders.userWorkOrderDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.workOrderId),
      visible: (item) => item?.statusName === "جدید",
    },
  ];
  // Get WOrkOrder List *****************************************
  const getWorkOrderList = async () => {
    const list = await GetAllWorkOrderApi(token);
    if (list.status === 403) {
      setTimeout(() => {
        window.location.href = '/';
      }, 3400);
      toast.ErrorNotify('خطای دسترسی ! شما مجوز ورود به این بخش را ندارید');
      return;
    }
    if (list.status === 200) {
      const arr = list.data.map((item, index: number) => {
        const goal = item.statusName;
        const style = Object.entries(statusStyles)
          .map(([key, value]) => ({ key, ...value }))
          .find((status) => status.text === goal);
        return {
          id: index + 1,
          title: item.title || "-",
          timeStatus: item.timeStatus,
          typeName: item.typeName === "PM" ? "نگهداری پیشگیرانه" : "تعمیرات اصلاحی",
          department: item?.departmentName,
          statusName: item.statusName || "نامشخص",
          statusLabel: (
            <span className={`badge px-2 py-1 rounded shadow-sm ${style?.class || "bg-dark text-white"}`}>
              {style?.text || "Unknown"}
            </span>
          ),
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
      setAllData(arr);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // FILTER BY TYPE ************************************
  const handleFilterByType = (type: string) => {
    const typeName = type == "PM" ? "نگهداری پیشگیرانه" : "تعمیرات اصلاحی";
    const filterList = allData.filter(f => f.typeName == typeName);
    setData(filterList);
  }
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - WorkOrders',
        description: 'WorkOrders Manage',
      }),
    );
    getWorkOrderList();
  }, []);
  React.useEffect(() => {
    if (tab == "همه") {
      setData(allData);
      return;
    }
    setData(allData.filter(item => item.statusName === tab));
  }, [tab, allData]);
  const statusCounts = React.useMemo(() => {
    const counts: Record<string, number> = {
      همه: allData.length,
    };

    allData.forEach(item => {
      counts[item.statusName] = (counts[item.statusName] || 0) + 1;
    });
    return counts;
  }, [allData]);
  // RETURN **********************************************************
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
                px: 3,
                py: 1.5,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: "#1F2937",
                  }}
                >
                  مدیریت درخواست‌ها
                </Typography>

                <Typography
                  sx={{
                    mt: .5,
                    fontSize: 13,
                    color: "#7C8798",
                  }}
                >
                  مشاهده، ایجاد و مدیریت تمامی درخواست‌های کاری
                </Typography>
              </Box>

              {permissions.includes("WorkOrders.userWorkOrderCreate") && (
                <Button
                  variant="contained"
                  endIcon={<AddCircleOutlineIcon />}
                  onClick={() => setModal(true)}
                  sx={{
                    height: 40,
                    px: 2,
                    borderRadius: 2.5,
                    bgcolor: "#36ADA3",
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "0 8px 20px rgba(54,173,163,.18)",

                    "&:hover": {
                      bgcolor: "#2B8D84",
                    },
                  }}
                >
                  درخواست جدید
                </Button>
              )}
            </Box>
            {/* TABS */}
            <Box
              sx={{
                px: 2,
                py: 1,
                borderTop: "1px solid #EEF2F7",
                borderBottom: "1px solid #EEF2F7",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 3,
                overflow: "hidden",
              }}
            >
              {/* ---------- Right : Status Tabs ---------- */}
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  overflowX: "auto",
                  flex: 1,

                  "&::-webkit-scrollbar": {
                    display: "none",
                  },
                }}
              >
                {tabs.map((item) => {
                  const active = tab === item.id;

                  return (
                    <ButtonBase
                      key={item.id}
                      onClick={() => setTab(item.id)}
                      sx={{
                        position: "relative",

                        px: 2,
                        py: 1.6,

                        borderBottom: active
                          ? `3px solid ${item.color}`
                          : "3px solid transparent",

                        transition: ".25s",

                        "&:hover": {
                          bgcolor: "#F8FAFC",
                        },
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                      >
                        <Avatar
                          sx={{
                            width: 28,
                            height: 28,

                            bgcolor: active
                              ? `${item.color}20`
                              : "#F1F5F9",

                            color: active
                              ? item.color
                              : "#94A3B8",
                          }}
                        >
                          {item.icon}
                        </Avatar>

                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: active ? 700 : 500,
                            color: active
                              ? "#111827"
                              : "#64748B",
                          }}
                        >
                          {item.label}
                        </Typography>

                        <Chip
                          label={statusCounts[item.id] || 0}
                          size="small"
                          sx={{
                            height: 22,
                            fontWeight: 700,

                            bgcolor: active
                              ? item.color
                              : "#EEF2F7",

                            color: active
                              ? "#fff"
                              : "#64748B",
                          }}
                        />
                      </Stack>
                    </ButtonBase>
                  );
                })}
              </Box>
              {/* ---------- Left : Type Filter ---------- */}

              <Paper
                elevation={0}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  p: 0.5,
                  borderRadius: 100,
                  bgcolor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                }}
              >
                {[
                  {
                    id: "PM",
                    label: "نگهداری پیشگیرانه",
                    icon: <SecurityRoundedIcon />,
                    color: "#2563EB",
                  },
                  {
                    id: "CM",
                    label: "تعمیرات اصلاحی",
                    icon: <BuildRoundedIcon />,
                    color: "#F97316",
                  },
                ].map((item) => {
                  const active = workOrderType === item.id;

                  return (
                    <ButtonBase
                      key={item.id}
                      onClick={() => {
                        setWorkOrderType(item.id);
                        handleFilterByType(item.id);
                      }}
                      sx={{
                        px: 1.5,
                        py: 1,
                        borderRadius: 100,
                        transition: ".25s",
                        display: "flex",
                        alignItems: "center",
                        gap: 1.2,

                        "&:hover": {
                          bgcolor: "#fff",
                        },
                      }}
                    >
                      {/* Radio */}
                      <Box
                        sx={{
                          width: 18,
                          height: 18,
                          borderRadius: "50%",
                          border: `2px solid ${active ? item.color : "#CBD5E1"
                            }`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: ".25s",
                        }}
                      >
                        <Box
                          sx={{
                            width: active ? 8 : 0,
                            height: active ? 8 : 0,
                            borderRadius: "50%",
                            bgcolor: item.color,
                            transition: ".25s",
                          }}
                        />
                      </Box>

                      {React.cloneElement(item.icon, {
                        sx: {
                          fontSize: 18,
                          color: active ? item.color : "#7f7f80",
                          transition: ".25s",
                        },
                      })}

                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: active ? 700 : 500,
                          color: active ? "#0F172A" : "#777c83",
                          transition: ".25s",
                        }}
                      >
                        {item.label}
                      </Typography>
                    </ButtonBase>
                  );
                })}
              </Paper>
            </Box>

            {/* TABLE */}
            <Box
              sx={{
                p: 2,
                bgcolor: "#fff",
              }}
            >
              <NewDataGrid
                init={{
                  data,
                  columns,
                  header,
                }}
              />
            </Box>

            {/* MODALS */}
            <CloseWorkOrderModal
              list={getWorkOrderList}
              token={token}
              id={selectedWorkOrderId}
              openModal={archiveModal}
              setOpenModal={closeModals}
            />

            <CreateWorkOrderModal
              list={getWorkOrderList}
              token={token}
              id={selectedWorkOrderId}
              openModal={modal}
              setOpenModal={closeModals}
            />

            <DeleteWorkOrderModal
              list={getWorkOrderList}
              token={token}
              id={selectedWorkOrderId}
              openModal={deleteModal}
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

              <Skeleton
                animation="wave"
                variant="rounded"
                width={140}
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
export default WorkOrderList;