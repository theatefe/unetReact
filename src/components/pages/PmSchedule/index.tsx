import React from 'react';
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
import IconEdit from '../../ui/icon/IconEdit';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreatePmScheduleModal from '../../ui/modals/pmSchedule/CreatePmWorkOrderModal';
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
    header: 'عنوان',
    size: 250,
  },
  {
    accessorKey: 'asset',
    header: 'تجهیز',
    size: 100,
  },
  {
    accessorKey: 'department',
    header: 'دپارتمان',
    size: 150,
  },
  {
    accessorKey: 'frequency',
    header: 'دوره تناوب',
    size: 100,
  },
  {
    accessorKey: 'nextDueDate',
    header: ' سررسید بعدی',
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
  // QUERY *********************************************************
  // ***************************************************************
  // open edit modal ************************************************
  const openEditModal = (id: string) => {
    setSelectedWorkOrderId(id);
    setModal(true);
  };
  // close modal ****************************************************
  const closeModals = () => {
    setSelectedWorkOrderId(null);
    setModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('PmSchedules.userPmScheduleUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9100",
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
        frequency: item?.frequencyInterval + '-' + item?.frequencyTypeName,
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
        title: 'مدار - مدیریت زمان‌بندی نگهداری پیشگیرانه',
        description: ' برنامه‌ زمان‌بندی نگهداری پیشگیرانه',
      }),
    );
    getPmSchedulesList();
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
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت زمان‌بندی برنامه نگهداری پیشگیرانه </h3></div>
                <div className="col-6 text-left">
                  {
                    permissions.includes('PmSchedules.userPmScheduleCreate') &&
                  <Button
                    onClick={() => {
                      setModal(true);
                    }}
                    sx={{ m: 1, mb: 0, backgroundColor: '#2a5298' }}
                    color="info"
                    variant="contained"
                    disableElevation
                    endIcon={<AddCircleOutlineIcon />}
                  >
                    ثبت برنامه پیشگیرانه جدید
                  </Button>
                  }
                </div>
                <CreatePmScheduleModal
                  list={getPmSchedulesList}
                  token={token}
                  id={selectedWorkOrderId}
                  openModal={modal}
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
export default PmScheduleList;