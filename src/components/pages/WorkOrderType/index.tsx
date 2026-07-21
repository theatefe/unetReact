import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllWorkorderTypesApi from '../../api/WorkOrderType/GetAll';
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
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateWorkorderTypeModal from '../../ui/modals/workOrderType/CreateWorkorderTypeModal';
import DeleteWorkorderTypeModal from '../../ui/modals/workOrderType/DeleteWorkorderTypeModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'والد', 'عنوان‌', 'توضیحات', 'نعداد زیرمجموعه', 'تاریخ ثبت'];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'name',
    header: 'عنوان',
    size: 60,
  },
  {
    accessorKey: 'description',
    header: 'توضیحات',
    size: 200,
  },
  {
    accessorKey: 'date',
    header: 'تاریخ ثبت',
    size: 60,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 200,
  },
];


const WorkOrderTypesList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [selectedTypeId, setSelectedTypeId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open info modal ***********************************************
  const openDeleteModal = (id: number) => {
    setSelectedTypeId(id);
    setDeleteModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: number) => {
    setSelectedTypeId(id);
    setModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedTypeId(null);
    setDeleteModal(false);
    setModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('WorkOrderTypes.userWorkOrderTypeUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item.typeId),
    },
    permissions.includes('WorkOrderTypes.userWorkOrderTypeDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.typeId),
    },
  ];
  // Get WorkOrderType List ********************************
  const getWorkorderTypesList = async () => {
    const list = await GetAllWorkorderTypesApi(token);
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
        name: item.name,
        description: item.description,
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
        title: 'Carex - WorkOrder Types',
        description: 'WorkOrder Types Manage',
      }),
    );
    getWorkorderTypesList();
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
                مدیریت انواع دستورکار
              </h3>
            </Box>

            {/* ACTION */}
            {permissions.includes(
              "WorkOrderTypes.userWorkOrderTypeCreate"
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
                  ثبت تایپ جدید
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

          {/* MODALS */}
          <CreateWorkorderTypeModal
            list={getWorkorderTypesList}
            token={token}
            id={selectedTypeId}
            openModal={modal}
            setOpenModal={closeModal}
          />

          <DeleteWorkorderTypeModal
            list={getWorkorderTypesList}
            token={token}
            id={selectedTypeId}
            openModal={deleteModal}
            setOpenModal={closeModal}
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
              mb: 2,
              gap: 2,
            }}
          >
            <Skeleton
              animation="wave"
              variant="rounded"
              width="20%"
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
export default WorkOrderTypesList;