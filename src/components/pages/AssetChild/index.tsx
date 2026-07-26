import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams, useNavigate } from 'react-router-dom';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAssetCategoryApi from '../../api/AssetCategoriy/GetOne';
import GetAllAssetsByCategoryIdApi from '../../api/Asset/GetAllByCategoryId';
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
import IconMeter from '../../ui/icon/IconPlusCircle';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateAssetModal from '../../ui/modals/asset/CreateAssetModal';
import DeleteAssetModal from '../../ui/modals/asset/DeleteAssetModal';
import DetailAssetModal from '../../ui/modals/asset/DetailAssetModal';
// OTHER *******************************************************
import {
  jalaliDate,
  jalaliDateWithTime,
} from '../../helpers/convertDate.helper';
// COLUMNS FOR GRID **************************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'دسته بندی', 'عنوان', 'والد', 'شماره سریال', 'محل استقرار', 'تاریخ ثبت'];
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
    size: 200,
  },
  {
    accessorKey: 'category',
    header: ' دسته بندی',
    size: 60,
  },
  {
    accessorKey: 'parent',
    header: 'والد',
    size: 60,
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
  //   size: 120,
  // },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 50,
  },
];


const AssetChildList = () => {
  // PARAMS ********************************************************
  const { catId } = useParams();
  // REDUX *********************************************************
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [selectedCatId, setSelectedCatId] = React.useState(null);
  const [data, setData] = React.useState([]);
  const [assetList, setAssetList] = React.useState([]);
  const [assetCat, setAssetCat] = React.useState(null);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [infoModal, setInfoModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open info modal ***********************************************
  const openDeleteModal = (id: number) => {
    setSelectedCatId(id);
    setDeleteModal(true);
  };
  // open Info modal ************************************************
  const openInfoModal = (id: string) => {
    setSelectedCatId(id);
    setInfoModal(true);
  };
  // open edit modal ************************************************
  const openEditModal = (id: number) => {
    setSelectedCatId(id);
    setModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedCatId(null);
    setDeleteModal(false);
    setModal(false);
    setInfoModal(false);
  };
  // BUtton list Option ********************************
  const actions = [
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
    const list = await GetAllAssetsByCategoryIdApi(token, catId);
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
        status: item.assetStatus?.assetLStatusName,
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
  // Get AssetCat  *******************************************
  const getAssetCat = async () => {
    const category = await GetAssetCategoryApi(token, catId);
    if (category.status === 403) {
      setTimeout(() => {
        window.location.href = '/';
      }, 3400);
      toast.ErrorNotify('خطای دسترسی ! شما مجوز ورود به این بخش را ندارید');

      return;
    }
    if (category.status === 200) {
      setAssetCat(category.data);
    }
    dispatch(setIsLoading(false));
    setIsloaded(true)
  };
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - Assets',
        description: 'Assets Manage',
      }),
    );
    getAssetCat();
    getAssetsList();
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
                مدیریت تجهیزات {assetCat?.name}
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
            <NewDataGrid
              init={{
                data,
                columns,
                header,
              }}
            />
          </Box>

          {/* MODALS */}
          <CreateAssetModal
            list={getAssetsList}
            token={token}
            id={selectedCatId}
            openModal={modal}
            setOpenModal={closeModal}
            assetList={assetList}
          />

          <DetailAssetModal
            list={getAssetsList}
            token={token}
            id={selectedCatId}
            openModal={infoModal}
            setOpenModal={closeModal}
          />

          <DeleteAssetModal
            list={getAssetsList}
            token={token}
            id={selectedCatId}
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
export default AssetChildList;