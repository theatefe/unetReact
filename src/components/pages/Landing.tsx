import React from 'react';
import ReactECharts from "echarts-for-react";
// MODAL ****************************************************
import ReportDepartmentModal from '../ui/modals/report/DepartmentReportModal';
// MUI ******************************************************
import { useDispatch, useSelector } from 'react-redux';
import {
  Grid,
  Box,
  Typography,
  Divider,
  Button,
  Modal,
  Select,
  MenuItem,
  FormControl,
  InputAdornment,
  IconButton
} from "@mui/material";
// MUI ICONS *************************************************
import FilterListIcon from "@mui/icons-material/FilterList";
import RefreshIcon from "@mui/icons-material/Refresh";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
// API *******************************************************
import GetReportDepartmentsApi from '../api/Report/ReportSummary';
import GetReportWorkOrdersApi from '../api/Report/ReportByState';
import GetReportAssetsApi from '../api/Report/ReportWorkOrdersByAsset';
// REDUX SETTER ***********************************************
import { RootState } from './../redux/reducers';
import { setIsLoading, setMetaData } from '../redux/reducers/page';
// UI ********************************************************
import { georgianDate, jalaliDate } from './../helpers/convertDate.helper';
import { ToInt } from './../helpers/NumberTools';


const Landing = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  //  const permissions = auth.userInfo.permissions;
  const token = auth.token;
  // STATE *********************************************************
  const [isLoaded, setIsLoaded] = React.useState(false);
  const today = new Date();
  // departments
  const [openDepartmentModal, setOpenDepartmentModal] = React.useState(false);
  const [departmentData, setDepartmentData] = React.useState([]);
  const [pmData, setPmDate] = React.useState([]);
  const [cmData, setCmData] = React.useState([]);
  const [departmentRange, setDepartmentRange] = React.useState("week");
  // states
  const [typeData, setTypeData] = React.useState([]);
  const [stateData, setStateData] = React.useState([]);
  const [typeRange, setTypeRange] = React.useState("week");
  const [stateRange, setStateRange] = React.useState("week");
  // assets
  const [assetsData, setAssetsData] = React.useState([]);
  const [assetTotals, setAssetTotals] = React.useState([]);
  // COMPONENTS *****************************************************
  const getAllSummaryReport = async (startDate, endDate) => {
    const list = await GetReportDepartmentsApi(token, startDate, endDate);
    const departments = [...new Set(list.data.map(i => i.departmentName))];
    setDepartmentData(departments);
    const pmList = [];
    const cmList = [];
    departments.forEach(dep => {
      const pm = list.data.find(i => i.departmentName === dep && i.workOrderTypeName === "PM");
      const cm = list.data.find(i => i.departmentName === dep && i.workOrderTypeName === "CM");
      pmList.push(pm ? pm.workOrderCount : 0);
      cmList.push(cm ? cm.workOrderCount : 0);
    });
    setPmDate(pmList);
    setCmData(cmList);
  }
  const getAllOrdersByState = async (startDate, endDate) => {
    const list = await GetReportWorkOrdersApi(token, startDate, endDate);
    const openOrders = list.data.filter(
      w => !["Closed", "Completed", "Rejected"].includes(w.workOrderState)
    );
    // PM / CM
    const pmCount = openOrders.filter(w => w.workOrderType === "PM").length;
    const cmCount = openOrders.filter(w => w.workOrderType === "CM").length;

    const typeData = [
      { value: pmCount, name: "PM" },
      { value: cmCount, name: "CM" }
    ];

    // وضعیت‌ها
    const states = [
      "New",
      "Pendding",
      "InProgress",
      "Completed",
      "Closed",
      "Rejected"
    ];

    const stateData = states.map(state => ({
      name: state,
      value: list.data.filter(w => w.workOrderState === state).length
    }));
    setTypeData(typeData);
    setStateData(stateData);
  }
  const getAllAssetsReports = async () => {
    const list = await GetReportAssetsApi(token);
    const assets = [...new Set(list.data.map(i => i.assetName))];
    const totalWorkOrders = [];
    assets.forEach(asset => {
      const totals = list.data.find(i => i.assetName === asset);
      totalWorkOrders.push(totals ? totals.totalWorkOrders : 0);
    })
    setAssetTotals(totalWorkOrders);
  }
  // MODALS *********************************************************
  // Department Modal //
  const handleDepartmentRangeChange = (event) => {
    const value = event.target.value;
    setDepartmentRange(value);
    updateDepartmentReport(value);
  };
  const updateDepartmentReport = (type) => {
    const today = new Date();
    let start = new Date();
    if (type === "day") start.setDate(today.getDate() - 1);
    if (type === "week") start.setDate(today.getDate() - 7);
    if (type === "month") start.setMonth(today.getMonth() - 1);
    if (type === "year") start.setFullYear(today.getFullYear() - 1);
    getAllSummaryReport(start, today);
  };
  const handleOpenDepartmentModal = () => {
    setOpenDepartmentModal(true);
  }
  const handleCloseModals = () => {
    setOpenDepartmentModal(false);
  }
  // WorkOrders Stetes //
  const handleTypeRangeChange = (event) => {
    const value = event.target.value;
    setTypeRange(value);
    updateByStateReport(value);
  };
  const handleStateRangeChange = (event) => {
    const value = event.target.value;
    setStateRange(value);
    updateByStateReport(value);
  };
  const updateByStateReport = (type) => {
    const today = new Date();
    let start = new Date();
    if (type === "day") start.setDate(today.getDate() - 1);
    if (type === "week") start.setDate(today.getDate() - 7);
    if (type === "month") start.setMonth(today.getMonth() - 1);
    if (type === "year") start.setFullYear(today.getFullYear() - 1);
    getAllOrdersByState(start, today);
  };
  // OPTIONS ********************************************************
  const departmentOption = {
    tooltip: {
      trigger: "axis"
    },

    legend: {
      data: ["PM", "CM"]
    },

    xAxis: {
      type: "category",
      data: departmentData
    },

    yAxis: {
      type: "value",
      min: 0,
      max: 10
    },

    series: [
      {
        name: "PM",
        type: "bar",
        data: pmData,
        itemStyle: {
          color: "#0b209c" // آبی
        }
      },
      {
        name: "CM",
        type: "bar",
        data: cmData,
        itemStyle: {
          color: "#e7b900" // خردلی
        }
      }
    ]
  };
  const workOrderTypeOption = (typeData: any[]) => ({
    tooltip: {
      trigger: "item",
      formatter: "{b}: {c} ({d}%)"
    },

    legend: {
      bottom: 0
    },

    series: [
      {
        name: "Open WorkOrders",
        type: "pie",
        radius: ["40%", "70%"], // donut style
        itemStyle: {
          borderRadius: 6,
          borderColor: "#fff",
          borderWidth: 2
        },

        data: typeData,

        color: [
          "#0b209c", // PM آبی
          "#e7b900"  // CM خردلی
        ]
      }
    ]
  });
  const workOrderStateOption = (stateData: any[]) => ({
    tooltip: {
      trigger: "item",
      formatter: "{b}: {c} ({d}%)"
    },

    legend: {
      bottom: 0
    },

    series: [
      {
        name: "WorkOrder Status",
        type: "pie",
        radius: ["40%", "70%"],

        itemStyle: {
          borderRadius: 6,
          borderColor: "#fff",
          borderWidth: 2
        },

        data: stateData,

        color: [
          "#1976d2", // New
          "#ffb300", // Pending
          "#29b6f6", // InProgress
          "#66bb6a", // Completed
          "#546e7a", // Closed
          "#ef5350"  // Rejected
        ]
      }
    ]
  });
  const assetsOption = {
    tooltip: {
      trigger: "axis"
    },

    legend: {
      data: ["EM"]
    },

    xAxis: {
      type: "category",
      data: assetsData
    },

    yAxis: {
      type: "value",
      min: 0,
      max: 25
    },

    series: [
      {
        name: "EM",
        type: "bar",
        data: assetTotals,
        itemStyle: {
          color: "#ca0303" // قرمز
        }
      },
    ]
  }
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    dispatch(setIsLoading(false));
    dispatch(
      setMetaData({
        title: 'مدار  : داشبورد',
        description: 'مدار :  داشبورد',
      }),
    );
    setIsLoaded(true);
    updateDepartmentReport(departmentRange);
    updateByStateReport(typeRange);
    getAllAssetsReports();
  }, []);
  // RETURN **********************************************************
  return (
    <>
      {/* Order States and Types */}
      <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
        <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
          <Box
            sx={{
              p: 2,
              bgcolor: "#ffffff",
              borderRadius: 3,
              boxShadow: 1,
              mb: 1,
            }
            }
          >
            {/* Header */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, color: "#333" }}
              >
                تعداد درخواست های باز
              </Typography>

              <Box sx={{ display: "flex", gap: 1, mb: 1 }}>

                {/* Date Range */}
                <FormControl size="small">
                  <Select
                    value={typeRange}
                    onChange={handleTypeRangeChange}
                    startAdornment={
                      <InputAdornment position="start">
                        <CalendarMonthIcon fontSize="small" />
                      </InputAdornment>
                    }
                    sx={{ minWidth: 140 }}
                  >
                    <MenuItem value="day">یک روز اخیر</MenuItem>
                    <MenuItem value="week">یک هفته اخیر</MenuItem>
                    <MenuItem value="month">یک ماه اخیر</MenuItem>
                    <MenuItem value="year">یک سال اخیر</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
            <Divider />
            <ReactECharts
              option={workOrderTypeOption(typeData)}
              style={{ height: 290 }}
            />
          </Box>
        </Grid>
        <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
          <Box
            sx={{
              p: 2,
              bgcolor: "#ffffff",
              borderRadius: 3,
              boxShadow: 1,
              mb: 1,
            }
            }
          >
            {/* Header */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, color: "#333" }}
              >
                تعداد درخواست کارها
              </Typography>

              <Box sx={{ display: "flex", gap: 1, mb: 1 }}>

                {/* Date Range */}
                <FormControl size="small">
                  <Select
                    value={stateRange}
                    onChange={handleStateRangeChange}
                    startAdornment={
                      <InputAdornment position="start">
                        <CalendarMonthIcon fontSize="small" />
                      </InputAdornment>
                    }
                    sx={{ minWidth: 140 }}
                  >
                    <MenuItem value="day">یک روز اخیر</MenuItem>
                    <MenuItem value="week">یک هفته اخیر</MenuItem>
                    <MenuItem value="month">یک ماه اخیر</MenuItem>
                    <MenuItem value="year">یک سال اخیر</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
            <Divider />
            <ReactECharts
              option={workOrderStateOption(stateData)}
              style={{ height: 290 }}
            />
          </Box>
        </Grid>
        <Grid item xs={12} md={12} sx={{ mx: "auto" }}>
          <Box
            sx={{
              p: 2,
              bgcolor: "#ffffff",
              borderRadius: 3,
              boxShadow: 1,
              mb: 2,
            }}
          >

            {/* Header */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2
              }}
            >
              <Box sx={{ width: 240 }}>
              </Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, color: "#333" }}
              >
                دستور کار دپارتمان‌ها
              </Typography>

              <Box sx={{ display: "flex", gap: 1 }}>

                {/* Date Range */}
                <FormControl size="small">
                  <Select
                    value={departmentRange}
                    onChange={handleDepartmentRangeChange}
                    startAdornment={
                      <InputAdornment position="start">
                        <CalendarMonthIcon fontSize="small" />
                      </InputAdornment>
                    }
                    sx={{ minWidth: 140 }}
                  >
                    <MenuItem value="day">یک روز اخیر</MenuItem>
                    <MenuItem value="week">یک هفته اخیر</MenuItem>
                    <MenuItem value="month">یک ماه اخیر</MenuItem>
                    <MenuItem value="year">یک سال اخیر</MenuItem>
                  </Select>
                </FormControl>

                {/* Filter Button */}
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<FilterListIcon />}
                  onClick={() => handleOpenDepartmentModal()}
                >
                  فیلتر
                </Button>
              </Box>
            </Box>

            <Typography
              variant="body2"
              align="center"
              sx={{ color: "gray", mb: 2 }}
            >
              {`تاریخ: ${jalaliDate(new Date())}`}
            </Typography>

            <Divider />

            {/* Chart */}
            <ReactECharts
              option={departmentOption}
              style={{
                height: 320,
                width: "100%",
              }}
            />

          </Box>
        </Grid>
        <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
          <Box
            sx={{
              p: 3,
              bgcolor: "#ffffff",
              borderRadius: 3,
              boxShadow: 1,
              mb: 3,
            }
            }
          >
            {/* Header */}
            < Typography
              variant="h6"
              align="center"
              sx={{ fontWeight: 600, mb: 0.5, color: "#333" }}
            >
              تجهیزات با بیشترین خرابی
            </Typography >
            <Typography
              variant="body2"
              align="center"
              sx={{ color: "gray", mb: 3 }}
            >
              {`تاریخ: ${jalaliDate(today)}`}
            </Typography>
            {/* Date Filters Row */}
            <Divider sx={{ my: 2 }} />
            {/* Chart */}
            <ReactECharts
              option={assetsOption}
              style={{
                height: 350,
                width: "100%",
              }}
            />
          </Box>
        </Grid>
        <ReportDepartmentModal
          list={getAllSummaryReport}
          openModal={openDepartmentModal}
          setOpenModal={handleCloseModals}
        />
      </Grid>
    </>
  );
};

export default Landing;
