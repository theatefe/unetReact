import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetWorkOrderInboxApi from '../../api/WorkOrder/Inbox';
// MUI **************************************************
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import { IconButton } from "@mui/material";
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// MUi Icon **************************************************
import IconForward from '../../ui/icon/IconUsersGroup';
import IconAssign from '../../ui/icon/IconUserPlus';
import IconStart from '../../ui/icon/IconPlayCircle';
import IconFinish from '../../ui/icon/IconLogout';
import IconReject from '../../ui/icon/IconArrowBackward';
import IconInfo from '../../ui/icon/IconInfoCircle';
import IconTasks from '../../ui/icon/IconListCheck';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import DetailWOrkOrderModal from '../../ui/modals/workOrderAssignment/DetailWorkOrderModal';
import ForwardWorkOrderModal from '../../ui/modals/workOrderAssignment/ForwardWorkOrderModal';
import AssignWorkOrderModal from '../../ui/modals/workOrderAssignment/AssignWorkOrderModal';
import StartWorkOrderModal from '../../ui/modals/workOrderAssignment/StartWorkOrderModal';
import FinishWorkOrderModal from '../../ui/modals/workOrderAssignment/FinishWorkOrderModal';
import RejectWorkOrderModal from '../../ui/modals/workOrderAssignment/RejectWorkOrderModal';
import AssignTaskModal from '../../ui/modals/WorkOrderTask/AssignWorkOrderTaskModal';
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
    accessorKey: 'description',
    header: 'عنوان درخواست',
    size: 60,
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
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const token = auth.token;
  // STATE *********************************************************
  const [selectedWorkOrderId, setSelectedWorkOrderId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [forwardModal, setForwardModal] = React.useState(false);
  const [assignModal, setAssignModal] = React.useState(false);
  const [startModal, setStartModal] = React.useState(false);
  const [finishModal, setFinishModal] = React.useState(false);
  const [rejectModal, setRejectModal] = React.useState(false);
  const [infoModal, setInfoModal] = React.useState(false);
  const [tasksModal, setTasksModal] = React.useState(false);
  const [workOrderName, setWorkOrderName] = React.useState(null);
  // QUERY *********************************************************
  // ***************************************************************
  // open info modal  *****************************************
  const openInfoModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setInfoModal(true);
  };
  // open forward modal  *****************************************
  const openForwardModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setForwardModal(true);
  };
  // open assign modal  *****************************************
  const openAssignModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setAssignModal(true);
  };
  // open start modal  *****************************************
  const openStartModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setStartModal(true);
  };
  // open finish modal  *****************************************
  const openFinishModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setFinishModal(true);
  };
  // open reject modal  *****************************************
  const openRejectModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setRejectModal(true);
  };
  // open tasks modal  ******************************************
  const openTasksModal = (id: string, description: string) => {
    setSelectedWorkOrderId(id);
    setWorkOrderName(description);
    setTasksModal(true);
  };
  // close modal ************************************************
  const closeModals = () => {
    setSelectedWorkOrderId(null);
    setForwardModal(false);
    setAssignModal(false);
    setStartModal(false);
    setFinishModal(false);
    setRejectModal(false);
    setInfoModal(false);
    setTasksModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    {
      title: "جزئیات درخواست",
      icon: <IconInfo />,
      color: "#1976d2", // آبی
      action: (item) => openInfoModal(item.workOrderId),
    },
    {
      title: "تخصیص وظایف",
      icon: <IconTasks />,
      color: "#ff9800", // نارنجی
      action: (item) => openTasksModal(item.workOrderId, item.description),
    },
    {
      title: "هدایت به دپارتمان",
      icon: <IconForward />,
      color: "#9c27b0", // بنفش
      action: (item) => openForwardModal(item.workOrderId),
    },
    {
      title: "تخصیص کاربر",
      icon: <IconAssign />,
      color: "#26c6da", // آبی‌فیروزه‌ای
      action: (item) => openAssignModal(item.workOrderId),
    },
    {
      title: "اجرا",
      icon: <IconStart />,
      color: "#2e7d32", // سبز
      action: (item) => openStartModal(item.workOrderId),
    },
    {
      title: "خاتمه",
      icon: <IconFinish />,
      color: "#004d40", // سبز تیره / نفتی
      action: (item) => openFinishModal(item.workOrderId),
    },
    {
      title: "بازگردانی",
      icon: <IconReject />,
      color: "#d32f2f", // قرمز
      action: (item) => openRejectModal(item.workOrderId),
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
          description: item.description,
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
                gap: 1.2,
              }}
            >
              {actions.map((act, index) => (
                <Tooltip key={index} title={act.title} arrow>
                  <IconButton
                    size="small"
                    onClick={() => act.action(item)}
                    sx={{
                      width: 36,
                      height: 36,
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
          )
        }
      });
      setData(arr);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // USE EFFECT ****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'مدار - مدیریت درخواست ها',
        description: ' مدیریت درخواست ها',
      }),
    );
    getWorkOrderList();
  }, []);
  // RETURN ********************************************************
  return (
    <Box sx={{ flexGrow: 1 }}>
      <div className="flex flex-col h-full">
        <div className="flex-grow flex items-center justify-center mt-3">
          {isLoaded ? <div className="w-full  bg-white shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
            <div className="p-4">
              {/* Header Section */}
              <div className="row mb-4">
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت درخواست های دریافتی </h3></div>
                <ForwardWorkOrderModal
                  list={getWorkOrderList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={forwardModal}
                  setOpenModal={closeModals}
                />
                <AssignWorkOrderModal
                  list={getWorkOrderList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={assignModal}
                  setOpenModal={closeModals}
                />
                <StartWorkOrderModal
                  list={getWorkOrderList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={startModal}
                  setOpenModal={closeModals}
                />
                <FinishWorkOrderModal
                  list={getWorkOrderList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={finishModal}
                  setOpenModal={closeModals}
                />
                <RejectWorkOrderModal
                  list={getWorkOrderList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={rejectModal}
                  setOpenModal={closeModals}
                />
                <DetailWOrkOrderModal
                  list={getWorkOrderList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={infoModal}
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
              </div>
              {/* Table Section */}
              <div className="overflow-x-auto">
                <NewDataGrid init={
                  { data, columns, header }
                } />
              </div>
            </div>
          </div> :
            <div className="w-full  bg-white shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
              <div className="p-4">
                {/* Header Section */}
                <div className="row mb-4">
                  <div className="col-11 text-right">
                    <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">
                      <Skeleton
                        sx={{ marginTop: '0px' }}
                        animation="wave"
                        variant="rounded"
                        width={'15%'}
                        height={40}
                      />
                    </h2></div>
                  <div className="col-1 text-left float-left">
                    <Skeleton
                      sx={{ marginTop: '0px', }}
                      animation="wave"
                      variant="rounded"
                      width={'100%'}
                      height={40}
                    />
                  </div>
                </div>
                {/* Table Section */}
                <div className="overflow-x-auto">
                  <Skeleton
                    sx={{ marginTop: '0px' }}
                    animation="wave"
                    variant="rounded"
                    width={'100%'}
                    height={650}
                  />
                </div>
              </div>
            </div>}

        </div>
      </div>
    </Box>
  );
};
export default WorkOrderAssignmentList;