import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllLocationApi from '../../api/Location/GetAllBySiteId';
// MUI **************************************************
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import Switch from '@mui/material/Switch';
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
import CreateLocationModal from '../../ui/modals/location/CreateLocationModal';
import DeleteLocationModal from '../../ui/modals/location/DeleteLocationModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'والد', 'محل استقرار', 'کد اختصاصی', 'تاریخ ثبت'];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'parent',
    header: 'والد',
    size: 60,
  },
  {
    accessorKey: 'name',
    header: 'عنوان',
    size: 60,
  },
  {
    accessorKey: 'code',
    header: 'کد اختصاصی',
    size: 60,
  },
  {
    accessorKey: 'siteName',
    header: 'سایت',
    size: 100,
  },
  {
    accessorKey: 'childCount',
    header: 'تعداد زیرمجموعه',
    size: 30,
  },
  {
    accessorKey: 'date',
    header: 'تاریخ ثبت',
    size: 120,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 50,
  },
];


const LocationList = () => {
  // PARAMS ********************************************************
  const { siteId } = useParams();
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  //const permissions = auth.userInfo.Role.Permissions;
  const token = auth.token;
  // STATE *********************************************************
  const [selectedLocationId, setSelectedLocationId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [locationLst, setLocationLst] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open info modal ***********************************************
  const openDeleteModal = (id: number) => {
    setSelectedLocationId(id);
    setDeleteModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: number) => {
    setSelectedLocationId(id);
    setModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedLocationId(null);
    setDeleteModal(false);
    setModal(false);
  };
  // BUtton list Option ********************************
    const actions = [
      {
        title: "ویرایش",
        icon: <IconEdit />,
        color: "#ff9800",
        action: (item) => openEditModal(item.locationId),
      },
      {
        title: "حذف",
        icon: <IconTrash />,
        color: "#d32f2f",
        action: (item) => openDeleteModal(item.locationId),
      },
    ];
  // Get Location List ********************************
  const getLocationList = async () => {
    const list = await GetAllLocationApi(token, siteId);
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
        name: <Tooltip title={item.code} arrow>
                  <span style={{ backgroundColor: '#15418de6' }} className='text-white fs-7 p-2 py-1 rounded-pill shadow-sm d-inline-block w-100'>
                    {item.name}
                  </span>
        </Tooltip>,
        code: item.code,
        siteName: item.siteName,
        parent: item.parentLocationName || '-',
        childCount: item.childCount,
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
      setLocationLst(list.data);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'مدار - مدیریت مکان ها',
        description: 'مدیریت مکان ها و محل استقرار',
      }),
    );
    getLocationList();
  }, []);
  // RETURN **********************************************************
  return (
    <Box sx={{ flexGrow: 1 }}>
      <div className="flex flex-col h-full">
        <div className="flex-grow flex items-center justify-center mt-3">
          {isLoaded ? <div className="w-full  bg-white shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
            <div className="p-4">
              {/* Header Section */}
              <div className="row mb-4">
                <div className="col-6 text-right"><h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200 float-left">مدیریت لوکیشن و محل استقرار</h3></div>
                <div className="col-6 text-left">
                  {/* {
                    permissions.find((p) => p.operationId === 'tenantCreateCourseLevelCategory') ? */}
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
                    ثبت مکان جدید
                  </Button>
                  {/* : null
                  } */}
                </div>
                <CreateLocationModal
                  list={getLocationList}
                  token={token}
                  siteId={siteId}
                  id={selectedLocationId}
                  openModal={modal}
                  setOpenModal={closeModal}
                  locationList={locationLst}
                />
                <DeleteLocationModal
                  list={getLocationList}
                  token={token}
                  id={selectedLocationId}
                  openModal={deleteModal}
                  setOpenModal={closeModal}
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
export default LocationList;