import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
// REDUX SETTER *****************************************
import { RootState } from '../../redux/reducers';
import { setIsLoading, setMetaData } from '../../redux/reducers/page';
// API **************************************************
import GetAllAssetMetersApi from '../../api/AssetMeter/GetAll';
// MUI **************************************************
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Skeleton from '@mui/material/Skeleton';
import { Button, Grid, Paper } from "@mui/material";
// TOAST ******************************************************
import * as toast from '../../ui/Toast';
// MUi Icon **************************************************
import PrecisionManufacturingRoundedIcon from "@mui/icons-material/PrecisionManufacturingRounded";
import UpdateRoundedIcon from "@mui/icons-material/UpdateRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
// component ***************************************************
import NewDataGrid from '../../ui/grid/NewDataGrid';
// MODELS ******************************************************
import DashboardHeader from './components/DashboardHeader';
import UpdateTrendChart from './components/UpdateTrendChart';
import KPIStatCard from './components/KPICards';
import UpdateValueAssetMeterModal from '../../ui/modals/assetMeter/UpdateValueAssetMeterModal';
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
    header: '',
    size: 10,
  },
  {
    accessorKey: 'assetName',
    header: 'تجهیز',
    size: 150,
  },
  {
    accessorKey: 'meterTypeName',
    header: 'شاخص کارکرد',
    size: 100,
  },
  {
    accessorKey: 'currentValue',
    header: 'آخرین مقدارثبت‌شده',
    size: 40,
  },
  {
    accessorKey: "statusName",
    header: "وضعیت",
    size: 40,
  },
  {
    accessorKey: 'date',
    header: 'آخرین ثبت',
    size: 40,
  },
  {
    accessorKey: 'option',
    header: 'عملیات',
    size: 120,
  },
];


const UpdateMeterList = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  // const permissions = auth?.permissions?.global;
  const token = auth.token;
  // STATE *********************************************************
  const [allData, setAllData] = React.useState([]);
  const [data, setData] = React.useState([]);
  const [isLoaded, setIsloaded] = React.useState(false);
  const statistics = allData.reduce(
    (acc, item) => {
      acc.total++;
      if (item.status === "عادی") {
        acc.updated++;
      }
      if (item.status === "بحرانی") {
        acc.late++;
      }
      if (item.status === "هشدار") {
        acc.needUpdate++;
      }
      return acc;
    },
    {
      total: 0,
      updated: 0,
      late: 0,
      needUpdate: 0,
    }
  );
  // modal *********************************************************
  const [selectedId, setselectedId] = React.useState(null);
  const [selectedAssetId, setselectedAssetId] = React.useState(null);
  const [updateModal, setUpdateModal] = React.useState(false);
  const cards = [
    {
      id: "ALL",
      label: "همه تجهیزات",
      count: statistics.total,
      progress: 100,
      description: "کارکرد تجهیزات ثبت شده",
      color: "#2563EB",
      icon: <PrecisionManufacturingRoundedIcon />,
    },
    {
      id: "UPDATED",
      label: "بروزرسانی شده",
      count: statistics.updated,
      progress: statistics.total === 0
        ? 0
        : Math.round(
          (statistics.updated / statistics.total) * 100
        ),
      description: "وضعیت نرمال",
      color: "#10B981",
      icon: <CheckCircleRoundedIcon />,
    },
    {
      id: "NEED_UPDATE",
      label: "نیاز به بروزرسانی",
      count: statistics.needUpdate,
      progress: statistics.total === 0
        ? 0
        : Math.round(
          (statistics.needUpdate / statistics.total) * 100
        ),
      description: "موعد بروزرسانی فرا رسیده",
      color: "#F59E0B",
      icon: <UpdateRoundedIcon />,
    },
    {
      id: "LATE",
      label: "دارای تأخیر",
      count: statistics.late,
      progress: statistics.total === 0
        ? 0
        : Math.round(
          (statistics.late / statistics.total) * 100
        ),
      description: "تاخیر در بروزرسانی",
      color: "#EF4444",
      icon: <WarningAmberRoundedIcon />,
    },
  ];
  // QUERY *********************************************************
  // ***************************************************************
  // HANDLE OPEN UPDATE MODAL *************************************
  const handleOpenModal = (item) => {
    setUpdateModal(true);
    setselectedAssetId(item.assetId);
    setselectedId(item.assetMeterId);
  }
  // HANDLE CLOSE UPDATE MODAL *************************************
  const handleCloseModal = () => {
    setUpdateModal(false);
    setselectedAssetId(null);
    setselectedId(null);
  }
  // Get AssetMeters List ********************************
  const getAssetMeterList = async () => {
    const list = await GetAllAssetMetersApi(token);
    if (list.status === 403) {
      setTimeout(() => {
        window.location.href = '/';
      }, 3400);
      toast.ErrorNotify('خطای دسترسی ! شما مجوز ورود به این بخش را ندارید');
      return;
    }
    if (list.status === 200) {
      const arr = list.data.map((item, index: number) => {
        return {
          id: index + 1,
          assetCategoryId: item.assetCategoryId,
          assetCategoryName: item.assetCategoryName,
          assetId: item.assetId,
          assetName: item.assetName || "-",
          assetMeterId: item.assetMeterId,
          assetMeterTypeId: item.assetMeterTypeId,
          meterTypeName: item.meterTypeName || "-",
          currentValue: item.currentValue,
          status: item.status,
          statusName: (
            <span
              className={`badge px-2 py-1 rounded-pill shadow-sm text-white ${item?.status === "عادی"
                ? "bg-success"
                : item?.status === "هشدار"
                  ? "bg-warning"
                  : item?.status === "بحرانی"
                    ? "bg-danger"
                    : "bg-secondary"
                }`}
            >
              {item?.status || "Unknown"}
            </span>
          ),
          maxUpdateTimeHours: item.maxUpdateTimeHours,
          lastUpdatedAt: item.lastUpdatedAt,
          date: <Tooltip title={jalaliDateWithTime(item.lastUpdatedAt)} arrow>
            <span>
              {jalaliDate(item.lastUpdatedAt) || "-"}
            </span>
          </Tooltip>,
          option: (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Button
                size="small"
                onClick={() => handleOpenModal(item)}
                startIcon={<RefreshRoundedIcon />}
                sx={{
                  height: 32,

                  px: 1.8,

                  borderRadius: "999px",

                  textTransform: "none",

                  fontSize: 12,

                  fontWeight: 700,

                  color: "#2563EB",

                  background:
                    "rgba(37,99,235,.08)",

                  border:
                    "1px solid rgba(37,99,235,.15)",

                  transition: "all .25s ease",

                  "& .MuiButton-startIcon": {
                    marginRight: 0.5,
                  },

                  "& svg": {
                    fontSize: 17,
                  },

                  "&:hover": {
                    background:
                      "#2563EB",

                    color: "#fff",

                    boxShadow:
                      "0 6px 18px rgba(37,99,235,.25)",

                    transform:
                      "translateY(-1px)",
                  },
                }}
              >
                بروزرسانی
              </Button>
            </Box>
          ),
        }
      });
      setData(arr);
      setAllData(arr);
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
    getAssetMeterList();
  }, []);
  // RETURN **********************************************************
  return (
    <Box sx={{ flexGrow: 1 }}>
      <UpdateValueAssetMeterModal
        token={token}
        assetId={selectedAssetId}
        id={selectedId} 
        openModal={updateModal}
        setOpenModal={handleCloseModal}
        list={getAssetMeterList}
        />
      <Box
        sx={{
          width: "100%",
          borderRadius: 3,
          p: 0,
        }}
      >
        {isLoaded ? (
          <>
            {/* HEADER */}
            <DashboardHeader list={getAssetMeterList} />
            <Box sx={{ mt: 0 }}>
              <Grid container spacing={2}>
                {/* ستون چپ */}
                <Grid item xs={12} lg={5}>
                  <Grid container spacing={1.5}>
                    {cards.map((item) => (
                      <Grid
                        item
                        xs={6}
                        key={item.id}
                      >
                        <KPIStatCard
                          title={item.label}
                          value={item.count}
                          subtitle={item.description}
                          icon={item.icon}
                          color={item.color}
                          progress={item.progress}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
                {/* ستون راست */}
                <Grid item xs={12} lg={7}>
                  <UpdateTrendChart list={allData} />
                </Grid>
              </Grid>
            </Box>

            <Box sx={{ mt: 1 }}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} lg={12}>
                  <Paper
                    elevation={0}
                    sx={{
                      borderRadius: "18px",
                      border: "1px solid rgba(226,232,240,.9)",
                      overflow: "hidden",
                    }}
                  >
                    <NewDataGrid
                      init={{
                        data,
                        columns,
                        header,
                      }}
                    />
                  </Paper>
                </Grid>
              </Grid>
            </Box>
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
export default UpdateMeterList;