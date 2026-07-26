import React from 'react';
// MUI ******************************************************
import { useDispatch, useSelector } from 'react-redux';
import {
  Grid,
  Box,
  Typography,
} from "@mui/material";
// API *******************************************************
import GetWorkOrdersforDepartmentApi from '../api/WorkOrder/GetAllForMyDepartment';
import GetWorkOrderIssuedApi from '../api/WorkOrder/GetAll';
// REDUX SETTER ***********************************************
import { RootState } from './../redux/reducers';
import { setIsLoading, setMetaData } from '../redux/reducers/page';
// CHART *****************************************************
import BoxCardTopChart from '../ui/chart/BoxCardTopChart';
import WorkorderTypesChart from '../ui/chart/WorkorderTypesChart';
import WorkorderAreaChart from '../ui/chart/WorkorderAreaChart';
import WorkorderAnalyzeChart from '../ui/chart/WorkorderAnalyzeChart';

const Landing = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const token = auth.token;
  const permissions = auth?.permissions?.global;
  const hasAssignmentInboxPermission = permissions.includes(
    "WorkOrderAssignments.userWorkOrderAssignmentInbox"
  );
  // STATE *********************************************************
  const [isLoaded, setIsLoaded] = React.useState(true);
  // states
  const [typeData, setTypeData] = React.useState([]);
  const [stateData, setStateData] = React.useState([]);
  const [assetData, setAssetData] = React.useState([]);
  const states = [
    "جدید",
    "در انتظار",
    "در حال انجام",
    "تکمیل شده",
    "بسته شده",
    "رد شده",
  ];
  const [kpiData, setKpiData] = React.useState([]);
  // COMPONENTS *****************************************************
  // getAll workOrders for my department ****************************
  const getAllWorkOrdersFun = async () => {
    const list = hasAssignmentInboxPermission ?
      await GetWorkOrdersforDepartmentApi(token) :
      await GetWorkOrderIssuedApi(token);
    if (list.status == 200) {
      const workOrders = list.data;
      if (workOrders && workOrders.length > 0) {
      // Types Report
      const pmCount = workOrders.filter(item => item.typeName === "PM").length;
      const cmCount = workOrders.filter(item => item.typeName === "CM").length;
      setTypeData([
        { value: pmCount, name: "PM" },
        { value: cmCount, name: "CM" },
      ]);
      // States Report
        const stateData = states.map(state => ({
          name: state,
          value: list.data.filter(item => item.statusName === state).length,
        }));
        setStateData(stateData);
        // Asset Report
        const assetData = Object.values(
          list.data.reduce((acc, item) => {
            const asset = item.asset?.name || "نامشخص";
            if (!acc[asset]) {
              acc[asset] = {
                name: asset,
                value: 0,
              };
            }
            acc[asset].value++;
            return acc;
          }, {} as Record<string, { name: string; value: number }>)
        );
        setAssetData(assetData);
      }
      // KPI Report
      const totalCount = list.data.length;
      const openCount = list.data.filter(item =>
        ["جدید", "در انتظار", "در حال انجام"].includes(item.statusName)
      ).length;
      const closedCount = list.data.filter(item =>
        ["تکمیل شده", "بسته شده"].includes(item.statusName)
      ).length;
      const rejectedCount = list.data.filter(
        item => item.statusName === "رد شده"
      ).length;
      setKpiData([
        {
          key: "total",
          title: "کل دستورکارها",
          value: totalCount,
        },
        {
          key: "open",
          title: "دستورکارهای باز",
          value: openCount,
        },
        {
          key: "closed",
          title: "دستورکارهای بسته شده",
          value: closedCount,
        },
        {
          key: "rejected",
          title: "دستورکارهای رد شده",
          value: rejectedCount,
        },
      ]);
    }
  }
  // USE EFFECT *****************************************************
  React.useEffect(() => {
    getAllWorkOrdersFun();
    dispatch(setIsLoading(false));
    dispatch(
      setMetaData({
        title: 'Carex - Dashboard',
        description: 'Dashboard Page',
      }),
    );
    setIsLoaded(false);
  }, []);
  // RETURN **********************************************************
  return !isLoaded ? (
    <Box
      sx={{
        bgcolor: "#f4f4f583",
        minHeight: "100vh",
        p: 1,
      }}
    >
      <Grid container spacing={3} mb={2}>
        <BoxCardTopChart
          kpiData={kpiData}
        />
      </Grid>
      <Grid container spacing={3} dir="rtl">
        {/* ===== TOP CHARTS ===== */}
        <WorkorderTypesChart
          typeData={typeData}
        />
        <WorkorderAreaChart
          stateData={stateData}
        />
        {/* ===== DEPARTMENT ===== */}
        <WorkorderAnalyzeChart
          assetData={assetData}
        />
      </Grid>
    </Box>
  ) : (<>
    <Box
      sx={{
        height: 250,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography color="text.secondary">
        در حال دریافت اطلاعات...
      </Typography>
    </Box></>);
};

export default Landing;
