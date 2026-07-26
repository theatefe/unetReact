import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllPmSchedulesApi from '../../api/PmSchedule/GetAll';
// MUI **************************************************
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import Button from '@mui/material/Button';
import { IconButton } from "@mui/material";
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// MUi Icon **************************************************
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import IconInfo from '../../ui/icon/IconInfoCircle';
import IconEdit from '../../ui/icon/IconEdit';
import IconTrash from '../../ui/icon/IconTrash';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreatePmScheduleModal from '../../ui/modals/pmSchedule/CreatePmWorkOrderModal';
import InfoPmWorkOrderModal from '../../ui/modals/pmSchedule/InfoPmWorkOrderModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID *********************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'عنوان', 'تجهیز', 'دپارتمان', 'نوع برنامه', 'الویت اجرا', 'زمان اولین اجرا'];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'title',
    header: 'عنوان',
    size: 120,
  },
  {
    accessorKey: 'asset',
    header: 'تجهیز',
    size: 100,
  },
  {
    accessorKey: 'department',
    header: 'دپارتمان',
    size: 60,
  },
  {
    accessorKey: 'mode',
    header: 'نوع برنامه',
    size: 60,
  },
  {
    accessorKey: 'prioretyCode',
    header: 'الویت اجرا',
    size: 60,
  },
  {
    accessorKey: 'nextDueDate',
    header: 'زمان اولین اجرا',
    size: 100,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 20,
  },
];


const PmScheduleList = () => {
  // REDUX *********************************************************
  const navigate = useNavigate();
  const dispatch = useDispatch();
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
  // QUERY *********************************************************
  // ***************************************************************
  // open edit modal ************************************************
  const openInfoModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setInfoModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setModal(true);
  };
  // close modal ****************************************************
  const closeModals = () => {
    setSelectedWorkOrderId(null);
    setModal(false);
    setInfoModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('PmSchedules.userPmScheduleGetById') && {
      title: "جزئیات درخواست",
      icon: <IconInfo />,
      color: "#00a2ff",
      action: (item) => openInfoModal(item.pmScheduleId),
      visible: () => true,
    },
    permissions.includes('PmSchedules.userPmScheduleUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9100",
      action: (item) => openEditModal(item.pmScheduleId),
    },
    permissions.includes('PmSchedules.userPmScheduleDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openEditModal(item.pmScheduleId),
    },
  ];
  // Get PmSchedules List ********************************
  const getPmSchedulesList = async () => {
    const list = await GetAllPmSchedulesApi(token);
    if (list.status === 403) {
      setTimeout(() => {
        window.location.href = '/';
      }, 3400);
      toast.ErrorNotify('خطای دسترسی ! شما مجوز ورود به این بخش را ندارید');

      return;
    }
    if (list.status === 200) {
      const arr = list.data.map((item, index: number) => ({
        id: index + 1,
        title: item?.title || '-',
        asset: item?.assetName,
        department: item?.departmentName,
        mode: item?.frequencyType == null ? "کارکرد تجهیز" : "دوره تناوب",
        prioretyCode: item?.prioretyCode,
        nextDueDate:
          (<Tooltip title={jalaliDateWithTime(item.nextDueDate)} arrow>
            <span>
              {jalaliDate(item.nextDueDate)}
            </span>
          </Tooltip>),
        option: (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            {actions.map((act, index) => (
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
      }));
      setData(arr);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - PmSchedules',
        description: 'PmSchedules Manage',
      }),
    );
    getPmSchedulesList();
  }, []);
  // RETURN **********************************************************
  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      {isLoaded ? (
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
            {/* TITLE */}
            <Box>
              <h3
                style={{
                  margin: 0,
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#111844",
                }}
              >
                مدیریت زمان‌بندی برنامه نگهداری پیشگیرانه
              </h3>
            </Box>

            {/* ACTION */}
            {permissions.includes(
              "PmSchedules.userPmScheduleCreate"
            ) && (
                <Button
                  onClick={() => setModal(true)}
                  variant="contained"
                  endIcon={<AddCircleOutlineIcon />}
                  sx={{
                    backgroundColor: "#36ADA3",
                    borderRadius: 2,
                    textTransform: "none",
                    px: 2,

                    "&:hover": {
                      backgroundColor: "#007979",
                    },
                  }}
                >
                  ثبت برنامه پیشگیرانه جدید
                </Button>
              )}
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

          {/* MODAL */}
          <CreatePmScheduleModal
            list={getPmSchedulesList}
            token={token}
            id={selectedWorkOrderId}
            openModal={modal}
            setOpenModal={closeModals}
          />
          <InfoPmWorkOrderModal
            list={getPmSchedulesList}
            token={token}
            id={selectedWorkOrderId}
            openModal={infoModal}
            setOpenModal={closeModals}
          />
        </Box>
      ) : (
        <Box
          sx={{
            width: "100%",
            borderRadius: 3,
            border: "1px solid rgba(17,24,68,0.08)",
            backgroundColor: "rgba(255,255,255,0.7)",
            p: 2,
          }}
        >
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
        </Box>
      )}
    </Box>
  );
};
export default PmScheduleList;