import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAssetApi from '../../api/Asset/GetOne';
import GetAllAssetMetersApi from '../../api/AssetMeter/GetAllByAssetId';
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
import IconTrash from '../../ui/icon/IconTrash';
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import CreateAssetMeterModal from '../../ui/modals/assetMeter/CreateAssetMeterModal';
import DeleteAssetMeterModal from '../../ui/modals/assetMeter/DeleteAssetMeterModal';
// OTHER *******************************************************
// COLUMNS FOR GRID ********************************************
// GENERATE TABLE ***********************************************
const header = ['ردیف', 'شاخص عملکرد', 'واحد', ' امتیاز سلامت'];
// Generate fake data (e.g., 100 people)
const columns = [
  {
    accessorKey: 'id',
    header: 'ردیف',
    size: 20,
  },
  {
    accessorKey: 'typeName',
    header: ' شاخص کارکرد',
    size: 60,
  },
  {
    accessorKey: 'currentValue',
    header: ' میزان کارکرد اولیه',
    size: 40,
  },
  {
    accessorKey: 'maxUpdateTimeHours',
    header: 'چرخه بروزرسانی',
    size: 40,
  },
  {
    accessorKey: 'warningTimeHours',
    header: 'مدت زمان اعلام هشدار تا ددلاین',
    size: 40,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 40,
  },
];

const AssetMeterList = () => {
  // REDUX *********************************************************
  const { assetId } = useParams();
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [data, setData] = React.useState([]);
  const [asset, setAsset] = React.useState(null);
  const [selectedMeterId, setSelectedMeterId] = React.useState(null);
  const [isLoaded, setIsloaded] = React.useState(false);
  // modal *********************************************************
  const [modal, setModal] = React.useState(false);
  const [deleteModal, setDeleteModal] = React.useState(false);
  // QUERY *********************************************************
  // ***************************************************************
  // open info modal ***********************************************
  const openDeleteModal = (id: number) => {
    setSelectedMeterId(id);
    setDeleteModal(true);
  };
  // close modal ****************************************************
  const closeModal = () => {
    setSelectedMeterId(null);
    setDeleteModal(false);
    setModal(false);
  };
  // BUtton list Option ********************************************
  const actions = [
    permissions.includes('AssetMeter.userAssetMeterDelete') && {
      title: "حذف",
      icon: <IconTrash />,
      color: "#d32f2f",
      action: (item) => openDeleteModal(item.assetMeterId),
    },
  ];
  // Get Asset  *******************************************************
  const getAsset = async () => {
    const asset = await GetAssetApi(token, assetId);
    if (asset.status === 403) {
      setTimeout(() => {
        window.location.href = '/';
      }, 3400);
      toast.ErrorNotify('خطای دسترسی ! شما مجوز ورود به این بخش را ندارید');
      return;
    }
    if (asset.status === 200) {
      setAsset(asset.data);
    }
  };
  // Get AssetMeter List *********************************************
  const getAssetMeterList = async () => {
    const list = await GetAllAssetMetersApi(token, assetId);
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
        typeName: item.meterTypeName ,
        currentValue: item.currentValue + ' (' + item.unit + ') ',
        maxUpdateTimeHours: item.maxUpdateTimeHours + ' ساعت ',
        warningTimeHours: item.warningTimeHours !== null ? item.warningTimeHours + 'ساعت قبل' : '-',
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
        title: 'Carex - AssetMeters',
        description: 'AssetMeters Manage',
      }),
    );
    getAsset();
    getAssetMeterList();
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
                مدیریت شاخص دارایی {asset?.name}
              </h3>
            </Box>

            {/* ACTION */}
            {permissions.includes(
              "AssetMeter.userAssetMeterCreate"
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
                  ثبت شاخص جدید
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
          <CreateAssetMeterModal
            list={getAssetMeterList}
            token={token}
            id={selectedMeterId}
            openModal={modal}
            setOpenModal={closeModal}
            assetId={assetId}
          />

          <DeleteAssetMeterModal
            list={getAssetMeterList}
            token={token}
            id={selectedMeterId}
            openModal={deleteModal}
            setOpenModal={closeModal}
            assetId={assetId}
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
export default AssetMeterList;