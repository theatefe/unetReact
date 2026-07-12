import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllAssetsApi from '../../api/Asset/GetAll';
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
import IconInfo from '../../ui/icon/IconInfoCircle';
import IconReport from '../../ui/icon/IconReport';
import IconMeter from '../../ui/icon/IconPlusCircle';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateAssetModal from '../../ui/modals/asset/CreateAssetModal';
import DeleteAssetModal from '../../ui/modals/asset/DeleteAssetModal';
import DetailAssetModal from '../../ui/modals/asset/DetailAssetModal';
import ReportAssetModal from '../../ui/modals/asset/ReportAssetModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'دسته بندی', 'والد', 'عنوان', 'محل استقرار', 'وضعیت تجهیز', 'تاریخ ثبت'];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'category',
    header: ' دسته بندی',
    size: 30,
  },
  {
    accessorKey: 'parent',
    header: 'والد',
    size: 60,
  },
  {
    accessorKey: 'name',
    header: 'عنوان',
    size: 200,
  },
  {
    accessorKey: 'location',
    header: 'محل استقرار',
    size: 60,
  },
  {
    accessorKey: 'status',
    header: 'وضعیت تجهیز',
    size: 60,
  },
  // {
  //   accessorKey: 'date',
  //   header: 'تاریخ ثبت',
  //   size: 60,
  // },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 50,
  },
];


const AssetList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [assetId, setAssetId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [assetCatList, setAssetCatList] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [infoModal, setInfoModal] = React.useState(false);
  const [reportModal, setReportModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open delete modal ***********************************************
  const openDeleteModal = (id: string) => {
    setAssetId(id);
    setDeleteModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: string) => {
    setAssetId(id);
    setModal(true);
  };
  // open Info modal ************************************************
  const openInfoModal = (id: string) => {
    setAssetId(id);
    setInfoModal(true);
  };
  // open Report modal ************************************************
  const openReportModal = (id: string) => {
    setAssetId(id);
    setReportModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setAssetId(null);
    setDeleteModal(false);
    setModal(false);
    setInfoModal(false);
    setReportModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
    permissions.includes('Asset.userAssetGetById') && {
      title: "گزارش دستورکارها",
      icon: <IconReport />,
      color: "#8c00ff",
      action: (item) => openReportModal(item.assetId),
    },
    permissions.includes('Asset.userAssetGetById') && {
      title: "نمایش جزئیات",
      icon: <IconInfo />,
      color: "#00a2ff",
      action: (item) => openInfoModal(item.assetId),
    },
    permissions.includes('AssetMeter.userAssetMeterListByAssetId') && {
      title: "شاخص دارایی",
      icon: <IconMeter />,
      color: "#008b07",
      action: (item) => {
        navigate(`/assetMeter/${item.assetId}`);
      },
    },
    permissions.includes('Asset.userAssetUpdate') && {
      title: "ویرایش",
      icon: <IconEdit />,
      color: "#ff9800",
      action: (item) => openEditModal(item.assetId),
    },
    permissions.includes('Asset.userAssetDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.assetId),
    },
  ];
  // Get Asset List ********************************
  const getAssetsList = async () => {
    const list = await GetAllAssetsApi(token);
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
        category: item.assetCategory?.assetCategoryName,
        name: <Tooltip title={'کد تجهیز: ' + item.assetCode} arrow>
          <span style={{ backgroundColor: '#CBF1F5' }} className='fs-7 p-2 py-1 rounded-pill shadow-sm d-inline-block w-100'>
            {item.name}
          </span>
        </Tooltip>,
        parent: item.parentAssetId ? item.parentAsset.assetParentName : '-',
        location: item.location?.assetLocationName,
        status: item.statusName,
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
      setAssetCatList(list.data);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - Assetes',
        description: 'Assets Manage',
      }),
    );
    getAssetsList();
  }, []);
  // RETURN **********************************************************
  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>

      {/* MAIN CARD */}
      {isLoaded ? (
        <Box
          sx={{
            width: "100%",
            borderRadius: 3,
            border: "1px solid rgba(17,24,68,0.08)",
            backgroundColor: "rgba(255, 255, 255, 0.438)",
            backdropFilter: "blur(00px)",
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
                مدیریت تجهیزات
              </h3>
            </Box>

            {/* ACTION */}
            {permissions.includes("Asset.userAssetCreate") && (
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
                ثبت تجهیز جدید
              </Button>
            )}
          </Box>

          {/* TABLE */}
          <Box sx={{ overflowX: "auto" }}>
            <NewDataGrid init={{ data, columns, header }} />
          </Box>

          {/* MODALS */}
          <CreateAssetModal
            list={getAssetsList}
            token={token}
            id={assetId}
            openModal={modal}
            setOpenModal={closeModal}
            assetList={assetCatList}
          />
          <DeleteAssetModal
            list={getAssetsList}
            token={token}
            id={assetId}
            openModal={deleteModal}
            setOpenModal={closeModal}
          />
          <DetailAssetModal
            list={getAssetsList}
            token={token}
            id={assetId}
            openModal={infoModal}
            setOpenModal={closeModal}
          />
          <ReportAssetModal
            list={getAssetsList}
            token={token}
            id={assetId}
            openModal={reportModal}
            setOpenModal={closeModal}
          />
        </Box>
      ) : (
        /* LOADING STATE */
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
            <Skeleton variant="rounded" width="20%" height={40} />
            <Skeleton variant="rounded" width={120} height={40} />
          </Box>

          {/* TABLE SKELETON */}
          <Skeleton
            variant="rounded"
            width="100%"
            height={650}
          />
        </Box>
      )}

    </Box>
  );
};
export default AssetList;