import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
import { IconButton } from "@mui/material";
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// MUi Icon **************************************************
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
import IconClose from '../../ui/icon/IconArchive';
import IconInfo from '../../ui/icon/IconInfoCircle';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateWorkOrderModal from '../../ui/modals/workOrder/CreateWorkOrderModal';
import DetailWorkOrderModal from '../../ui/modals/workOrder/DetailWorkOrderModal';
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
    size: 200,
  },
  {
    accessorKey: 'department',
    header: 'ارسال‌شده به',
    size: 60,
  },
  {
    accessorKey: 'statusName',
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
    size: 50,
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
  const [selectedWorkOrderId, setSelectedWorkOrderId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [infoModal, setInfoModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  const [archiveModal, setArchiveModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open delete modal ***********************************************
  const openDeleteModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setDeleteModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setModal(true);
  };
  // open close modal  *****************************************
  const openCloseModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setArchiveModal(true);
  };
  // open info modal  *****************************************
  const openInfoModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setInfoModal(true);
  };
  // close modal ****************************************************
  const closeModals = () => {
    setSelectedWorkOrderId(null);
    setArchiveModal(false);
    setDeleteModal(false);
    setInfoModal(false);
    setModal(false);
  };
  // BUtton list Option ********************************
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
      visible: (item) => ["Completed", "Rejected"].includes(item?.statusName),
    },
    permissions.includes('WorkOrders.userWorkOrderUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item.workOrderId),
      visible: (item) => item?.statusName === "New",
    },
    permissions.includes('WorkOrders.userWorkOrderDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.workOrderId),
      visible: (item) => item?.statusName === "New",
    },
  ];
  // Status Style Map *********************************
  const statusStyles = {
    New: { text: "ارسال‌شده", class: "bg-primary text-white" },
    Pending: { text: "درحال‌بررسی", class: "bg-warning text-dark" },
    InProgress: { text: "درحال انجام", class: "bg-info text-dark" },
    Completed: { text: "تکمیل شده", class: "bg-success text-white" },
    Closed: { text: "بسته‌شده", class: "bg-secondary text-white" },
    Rejected: { text: "رد شده", class: "bg-danger text-white" }
  };
  // Get WOrkOrder List ********************************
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
        const style = statusStyles[item?.statusName];
        return {
          id: index + 1,
          title: item.title || "-",
          department: item?.departmentName,
          statusName: (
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
      setData(arr);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'مدار - مدیریت درخواست ها',
        description: ' مدیریت درخواست ها',
      }),
    );
    getWorkOrderList();
  }, []);
  // RETURN **********************************************************
  return (
    <Box sx={{ flexGrow: 1 }}>
      <div className="flex flex-col h-full">
        <div className="flex-grow flex items-center justify-center mt-3">
          {isLoaded ? <div className="w-full  bg-white shadow rounded border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
            <div className="p-4">
              {/* Header Section */}
              <div className="row mb-4">
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت درخواست ها </h3></div>
                <div className="col-6 text-left">
                  {permissions.includes('WorkOrders.userWorkOrderCreate') &&
                    <Button
                      onClick={() => {
                        setModal(true);
                      }}
                      sx={{ my: 1, mb: 0, backgroundColor: '#2a5298' }}
                      color="info"
                      variant="contained"
                      disableElevation
                      endIcon={<AddCircleOutlineIcon />}
                    >
                      درخواست جدید
                    </Button>
                  }
                </div>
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
                <DetailWorkOrderModal
                  list={getWorkOrderList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={infoModal}
                  setOpenModal={closeModals}
                />
                <DeleteWorkOrderModal
                  list={getWorkOrderList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={deleteModal}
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
export default WorkOrderList;