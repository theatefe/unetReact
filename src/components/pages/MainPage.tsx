import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  InputBase,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

import UserIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import SecurityIcon from "@mui/icons-material/Security";
import ApartmentIcon from "@mui/icons-material/Apartment";
import PublicIcon from "@mui/icons-material/Public";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CategoryIcon from "@mui/icons-material/Category";
import DevicesIcon from "@mui/icons-material/Devices";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import AssignmentIcon from "@mui/icons-material/Assignment";
import BugReportIcon from "@mui/icons-material/BugReport";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";

import { setIsLoading, setMetaData } from "../redux/reducers/page";
import { RootState } from '../redux/reducers';

const MainPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const permissions = auth?.permissions?.global;

  const [tab, setTab] = React.useState(0);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    dispatch(setIsLoading(false));
    dispatch(
      setMetaData({
        title: "CMMS Dashboard",
        description: "Modern Maintenance System",
      })
    );
  }, []);

  const modules = [
    {
      title: "کاربران",
      items: [
        { title: "کاربران", desc: "مدیریت کاربران", icon: <UserIcon />, path: "/users", permission: "Users.userUsersList" },
        { title: "گروه‌ها", desc: "سطح دسترسی", icon: <GroupIcon />, path: "/groups", permission: "Groups.userGroupList" },
        { title: "نقش‌ها", desc: "Role Management", icon: <SecurityIcon />, path: "/roles", permission: "Roles.userRoleList" },
        { title: "دپارتمان", desc: "ساختار سازمانی", icon: <ApartmentIcon />, path: "/departments", permission: "Departments.userDepartmentList" },
      ],
    },
    {
      title: "دارایی‌ها",
      items: [
        { title: "سایت‌ها", desc: "محل‌ها", icon: <PublicIcon />, path: "/sites", permission: "Sites.userSiteList" },
        { title: "لوکیشن‌ها", desc: "موقعیت تجهیزات", icon: <LocationOnIcon />, path: "/locations", permission: "Locations.userLocationList" },
        { title: "دسته‌بندی", desc: "Asset Category", icon: <CategoryIcon />, path: "/assetCats", permission: "AssetCategories.userAssetCategoryList" },
        { title: "تجهیزات", desc: "Assets", icon: <DevicesIcon />, path: "/assets", permission: "Asset.userAssetList" },
      ],
    },
    {
      title: "وظایف",
      items: [
        { title: "گروه وظایف", desc: "Task Groups", icon: <AssignmentTurnedInIcon />, path: "/taskGroups", permission: "TaskTemplateGroup.userTaskTemplateGroupList" },
        { title: "تسک‌ها", desc: "Work Orders", icon: <AssignmentIcon />, path: "/tasks", permission: "TaskTemplate.userTaskTemplateList" },
      ],
    },
    {
      title: "خرابی‌ها",
      items: [
        { title: "کلاس خرابی", desc: "Failure Type", icon: <BugReportIcon />, path: "/failureClasses", permission: "FailureClasses.userFailureClassList" },
        { title: "علت‌ها", desc: "Root Cause", icon: <ReportProblemIcon />, path: "/causeCodes", permission: "CauseCodes.userCauseCodeList" },
        { title: "تعمیرات", desc: "Remedy", icon: <BuildCircleIcon />, path: "/remedyCodes", permission: "RemedyCodes.userRemedyCodeList" },
      ],
    },
  ];


  const filteredItems =
    modules[tab].items.filter(
      (i) =>
        i.title.includes(search) &&
        permissions?.includes(i.permission)
    );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#F8FAFC",
        px: 4,
        py: 3,
      }}
      dir="rtl"
    >

      {/* HEADER */}
      <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontSize: 20, fontWeight: 800, color: "#334155" }}>
          سیستم نگهداری و تعمیرات
        </Typography>

        <Typography sx={{ fontSize: 12, color: "#64748B" }}>
          مدیریت هوشمند تجهیزات، خرابی‌ها و عملیات
        </Typography>
      </Box>

      {/* SEARCH BAR */}
      <Paper
        sx={{
          display: "flex",
          alignItems: "center",
          px: 2,
          py: 1,
          borderRadius: 3,
          mb: 3,
          border: "1px solid #E2E8F0",
        }}
      >
        <SearchIcon sx={{ color: "#94A3B8" }} />
        <InputBase
          fullWidth
          placeholder="جستجو در ماژول‌ها..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ ml: 1 }}
        />
      </Paper>

      {/* TABS */}
      <Tabs
        value={tab}
        onChange={(e, v) => setTab(v)}
        sx={{
          mb: 3,

          "& .MuiTabs-indicator": {
            backgroundColor: "#3f3f8c",
          },
        }}
      >
        {modules.map((m, i) => (
          <Tab
            key={i}
            label={m.title}
            sx={{
              color: "#64748B",

              "&.Mui-selected": {
                color: "#334155",
                fontWeight: 700,
              },
            }}
          />
        ))}
      </Tabs>

      {/* GRID */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 2,
        }}
      >
        {filteredItems.map((item, i) => (
          <Paper
            key={i}
            onClick={() => navigate(item.path)}
            sx={{
              p: 2.5,
              borderRadius: 3,
              cursor: "pointer",
              background: "#fff",
              border: "1px solid #E2E8F0",
              transition: "0.2s",

              "&:hover": {
                borderColor: "#9189c5",
                transform: "translateY(-3px)",
                boxShadow: "0 10px 20px rgba(37,99,235,0.12)",
              },
            }}
          >
            {/* ICON */}
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: `
      linear-gradient(
        180deg,
        #6a6ebf 0%,
        #9189c5 45%,
        #9189c5 100%
      )
    `,
                color: "#F8FAFC",
                mb: 1.5,
              }}
            >
              {item.icon}
            </Box>

            <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
              {item.title}
            </Typography>

            <Typography sx={{ fontSize: 12, color: "#64748B" }}>
              {item.desc}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default MainPage;