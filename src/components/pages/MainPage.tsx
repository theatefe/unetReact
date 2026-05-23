import React from 'react';
import { useNavigate } from "react-router-dom";
import ReactECharts from "echarts-for-react";
// MODAL ****************************************************
import ReportDepartmentModal from '../ui/modals/report/DepartmentReportModal';
// MUI ******************************************************
import { useDispatch, useSelector } from 'react-redux';
import {
  Grid, Box, Typography, Card, CardActionArea, Divider
} from "@mui/material";
// MUI ICONS *************************************************
import UserIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import GroupIcon from '@mui/icons-material/Group';
import SecurityIcon from "@mui/icons-material/Security";
import PublicIcon from '@mui/icons-material/Public';
import TenantIcon from '@mui/icons-material/Circle';
import ApartmentIcon from "@mui/icons-material/Apartment";
import CategoryIcon from '@mui/icons-material/Category';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import BugReportIcon from '@mui/icons-material/BugReport';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import BuildCircleIcon from '@mui/icons-material/BuildCircle';
import DevicesIcon from '@mui/icons-material/Devices';
import AssignmentIcon from '@mui/icons-material/Assessment';
// REDUX SETTER ***********************************************
import { RootState } from './../redux/reducers';
import { setIsLoading, setMetaData } from '../redux/reducers/page';
// UI ********************************************************
import { georgianDate, jalaliDate } from './../helpers/convertDate.helper';
import { ToInt } from './../helpers/NumberTools';

const MainPage = () => {
  // REDUX *********************************************************
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  //  const permissions = auth.userInfo.permissions;
  const token = auth.token;
  // STATE *********************************************************
  const [isLoaded, setIsLoaded] = React.useState(false);
  // COMPONENTS *****************************************************
  const companyData = [
    {
      title: "کاربران",
      icon: <UserIcon fontSize="large" />,
      path: "/users",
      description: "مدیریت کاربران و سطوح دسترسی",
      gradientStart: "#8E2DE2",
      gradientEnd: "#4A00E0",
      glowColor: "rgba(200,150,255,0.4)"
    },
    {
      title: "گروه‌ها",
      icon: <GroupIcon fontSize="large" />,
      path: "/groups",
      description: "مدیریت گروه‌های کاربری",
      gradientStart: "#00C6FB",
      gradientEnd: "#005BEA",
      glowColor: "rgba(100,180,255,0.4)"
    },
    {
      title: "نقش و دسترسی",
      icon: <SecurityIcon fontSize="large" />,
      path: "/roles",
      description: "تعریف نقش‌ها و دسترسی‌ها",
      gradientStart: "#48B1BF",
      gradientEnd: "#06BEB6",
      glowColor: "rgba(100,220,230,0.4)"
    },
    {
      title: "دپارتمان‌",
      icon: <ApartmentIcon fontSize="large" />,
      path: "/departments",
      description: "ساختار سازمانی و دپارتمان‌ها",
      gradientStart: "#333399",
      gradientEnd: "#6666CC",
      glowColor: "rgba(100,100,200,0.4)"
    },
  ];
  const locationData = [
    {
      title: "سایت‌",
      icon: <PublicIcon fontSize="large" />,
      path: "/sites",
      description: "مدیریت سایت‌ها و مکان",
      gradientStart: "#FF7B25",
      gradientEnd: "#F25F4C",
      glowColor: "rgba(255,150,100,0.4)"
    },
  ];
  const assetData = [
    {
      title: "دسته‌بندی تجهیزات",
      icon: <CategoryIcon fontSize="large" />,
      path: "/assetCats",
      description: "دسته‌بندی انواع تجهیزات",
      gradientStart: "#DA22FF",
      gradientEnd: "#9733EE",
      glowColor: "rgba(220,150,255,0.4)"
    },
    {
      title: "تجهیزات", // نام جدید
      icon: <DevicesIcon fontSize="large" />, // آیکون مرتبط با تجهیزات
      path: "/assets", // مسیر مربوط به تجهیزات
      description: "لیست و وضعیت کلیه تجهیزات", // توضیحات
      gradientStart: "#10B981", // Emerald Green
      gradientEnd: "#047857",   // Darker Green
      glowColor: "rgba(80,220,150,0.4)"
    },
  ];
  const taskData = [
    {
      title: "گروه‌بندی وظایف",
      icon: <AssignmentTurnedInIcon fontSize="large" />,
      path: "/taskGroups",
      description: "سازماندهی و گروه‌بندی وظایف",
      gradientStart: "#1D4ED8",
      gradientEnd: "#1E3A8A",
      glowColor: "rgba(120,150,230,0.4)"
    },
    {
      title: "وظایف", // نام جدید
      icon: <AssignmentIcon fontSize="large" />, // آیکون مرتبط با وظایف
      path: "/tasks", // مسیر مربوط به وظایف
      description: "مدیریت و پیگیری وظایف جاری", // توضیحات
      gradientStart: "#6366F1", // Indigo
      gradientEnd: "#4338CA",   // Darker Indigo
      glowColor: "rgba(150,150,230,0.4)"
    },
  ];
  const codesData = [
    {
      title: "کلاس خرابی",
      icon: <BugReportIcon fontSize="large" />,
      path: "/failureClasses",
      description: "طبقه‌بندی انواع خرابی",
      gradientStart: "#DC2626",
      gradientEnd: "#991B1B",
      glowColor: "rgba(255,100,100,0.4)"
    },
    {
      title: "علت خرابی",
      icon: <ReportProblemIcon fontSize="large" />,
      path: "/causeCodes",
      description: "شناسایی علل ریشه‌ای خرابی",
      gradientStart: "#F59E0B",
      gradientEnd: "#D97706",
      glowColor: "rgba(255,180,80,0.4)"
    },
    {
      title: "اقدام اصلاحی",
      icon: <BuildCircleIcon fontSize="large" />,
      path: "/remedyCodes",
      description: "تعریف و مدیریت اقدامات اصلاحی",
      gradientStart: "#059669",
      gradientEnd: "#145A32",
      glowColor: "rgba(100,230,150,0.4)"
    },
  ];
  // MODALS *********************************************************
  // Department Modal ***********************************************
  // OPTIONS ********************************************************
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
  }, []);
  // RETURN **********************************************************
  return (
    <>
      <Grid container spacing={4} sx={{ p: 2 }}>
        {companyData.map((item, index) => (
          <Grid item xs={12} sm={6} md={2} key={index}>
            <Card
              onClick={() => navigate(item.path)}
              sx={{
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                maxWidth: 180,
                mx: "auto",
                color: "#fff",
                background: "linear-gradient(145deg, #052f77c7 0%, #3f4d5f 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 6px 18px #7b8dac81",
                transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 60%)",
                  pointerEvents: "none",
                },
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 14px 32px rgba(15, 23, 42, 0.28)",
                  background: "linear-gradient(145deg, #2a5298 0%, #455468 100%)",
                },
              }}
            >
              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: 130,
                  textAlign: "center",
                  gap: 1.5,
                }}
              >
                {/* ✅ Container آیکن حرفه‌ای‌تر */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.25s ease",
                  }}
                >
                  {item.icon}
                </Box>

                {/* ✅ تایپوگرافی سازمانی */}
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    letterSpacing: "0.3px",
                    opacity: 0.95,
                  }}
                >
                  {item?.title || "-"}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
        <Grid item xs={12} sm={6} md={12}>
          <Divider
            sx={{
              color: "#666666",
              fontWeight: 500,
              letterSpacing: '0.3px',
            }}
          >
            مدیریت دارایی
          </Divider>
        </Grid>
        {locationData.map((item, index) => (
          <Grid item xs={12} sm={6} md={2} key={index}>
            <Card
              onClick={() => navigate(item.path)}
              sx={{
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                maxWidth: 180,
                mx: "auto",
                color: "#fff",
                background: "linear-gradient(145deg, #052f77c7 0%, #3f4d5f 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 6px 18px #7b8dac81",
                transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 60%)",
                  pointerEvents: "none",
                },
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 14px 32px rgba(15, 23, 42, 0.28)",
                  background: "linear-gradient(145deg, #2a5298 0%, #455468 100%)",
                },
              }}
            >
              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: 130,
                  textAlign: "center",
                  gap: 1.5,
                }}
              >
                {/* ✅ Container آیکن حرفه‌ای‌تر */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.25s ease",
                  }}
                >
                  {item.icon}
                </Box>

                {/* ✅ تایپوگرافی سازمانی */}
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    letterSpacing: "0.3px",
                    opacity: 0.95,
                  }}
                >
                  {item?.title || "-"}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
        {assetData.map((item, index) => (
          <Grid item xs={12} sm={6} md={2} key={index}>
            <Card
              onClick={() => navigate(item.path)}
              sx={{
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                maxWidth: 180,
                mx: "auto",
                color: "#fff",
                background: "linear-gradient(145deg, #052f77c7 0%, #3f4d5f 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 6px 18px #7b8dac81",
                transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 60%)",
                  pointerEvents: "none",
                },
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 14px 32px rgba(15, 23, 42, 0.28)",
                  background: "linear-gradient(145deg, #2a5298 0%, #455468 100%)",
                },
              }}
            >
              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: 130,
                  textAlign: "center",
                  gap: 1.5,
                }}
              >
                {/* ✅ Container آیکن حرفه‌ای‌تر */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.25s ease",
                  }}
                >
                  {item.icon}
                </Box>

                {/* ✅ تایپوگرافی سازمانی */}
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    letterSpacing: "0.3px",
                    opacity: 0.95,
                  }}
                >
                  {item?.title || "-"}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
        <Grid item xs={12} sm={6} md={12}>
          <Divider
            sx={{
              color: "#666666",
              fontWeight: 500,
              letterSpacing: '0.3px',
            }}
          >
            مدیریت وظایف
          </Divider>
        </Grid>
        {taskData.map((item, index) => (
          <Grid item xs={12} sm={6} md={2} key={index}>
            <Card
              onClick={() => navigate(item.path)}
              sx={{
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                maxWidth: 180,
                mx: "auto",
                color: "#fff",
                background: "linear-gradient(145deg, #052f77c7 0%, #3f4d5f 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 6px 18px #7b8dac81",
                transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 60%)",
                  pointerEvents: "none",
                },
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 14px 32px rgba(15, 23, 42, 0.28)",
                  background: "linear-gradient(145deg, #2a5298 0%, #455468 100%)",
                },
              }}
            >
              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: 130,
                  textAlign: "center",
                  gap: 1.5,
                }}
              >
                {/* ✅ Container آیکن حرفه‌ای‌تر */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.25s ease",
                  }}
                >
                  {item.icon}
                </Box>

                {/* ✅ تایپوگرافی سازمانی */}
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    letterSpacing: "0.3px",
                    opacity: 0.95,
                  }}
                >
                  {item?.title || "-"}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
        <Grid item xs={12} sm={6} md={12}>
          <Divider sx={{
            color: "#666666",
            fontWeight: 500,
            letterSpacing: '0.3px',
          }}> مدیریت کدهای خرابی</Divider>
        </Grid>
        {codesData.map((item, index) => (
          <Grid item xs={12} sm={6} md={2} key={index}>
            <Card
              onClick={() => navigate(item.path)}
              sx={{
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                maxWidth: 180,
                mx: "auto",
                color: "#fff",
                background: "linear-gradient(145deg, #052f77c7 0%, #3f4d5f 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 6px 18px #7b8dac81",
                transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 60%)",
                  pointerEvents: "none",
                },
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 14px 32px rgba(15, 23, 42, 0.28)",
                  background: "linear-gradient(145deg, #2a5298 0%, #455468 100%)",
                },
              }}
            >
              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: 130,
                  textAlign: "center",
                  gap: 1.5,
                }}
              >
                {/* ✅ Container آیکن حرفه‌ای‌تر */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.25s ease",
                  }}
                >
                  {item.icon}
                </Box>

                {/* ✅ تایپوگرافی سازمانی */}
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    letterSpacing: "0.3px",
                    opacity: 0.95,
                  }}
                >
                  {item?.title || "-"}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

    </>
  );
};

export default MainPage;
