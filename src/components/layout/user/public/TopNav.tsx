import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

// MUI
import { Typography, Badge, Box, Stack } from "@mui/material";
import { styled, alpha } from "@mui/material/styles";

// Icons
import MenuIcon from "@mui/icons-material/MenuOutlined";
import CartablIcon from "@mui/icons-material/InboxOutlined";
import DashboardIcon from "@mui/icons-material/DashboardOutlined";
import WorkOrderIcon from "@mui/icons-material/AssignmentOutlined";
import PmIcon from "@mui/icons-material/ScheduleOutlined";
import AssetIcon from "@mui/icons-material/Devices";
import AssetMeterIcon from "@mui/icons-material/SpeedRounded";

// Redux
import { RootState } from "./../../../redux/reducers";

interface NavItemProps {
  active?: boolean;
  collapsed?: boolean;
}

interface TopNavProps {
  Open: boolean;
}

const NavItem = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active" && prop !== "collapsed",
})<NavItemProps>(({ active, collapsed }) => ({
  position: "relative",
  display: "flex",
  alignItems: "center",
  // ✅ RTL FIX
  direction: "rtl",
  minHeight: 48,
  padding: collapsed ? "10px 0" : "10px 5px",
  borderRadius: 18,
  cursor: "pointer",
  transition: "all 0.22s ease",
  overflow: "hidden",

  color: active ? "#1A1953" : "rgba(255, 255, 255, 0.753)",

  background: active ? "#F8FAFCeb" : "transparent",

  border: active
    ? `1px solid ${alpha("#fff", 0.14)}`
    : "1px solid transparent",

  boxShadow: active ? "0 8px 20px rgba(0,0,0,0.08)" : "none",

  "&::before": active
    ? {
      content: '""',
      position: "absolute",
      right: 8,
      top: "50%",
      transform: "translateY(-50%)",
      width: 4,
      height: 34,
      borderRadius: 999,
      background: "#1A1953",
    }
    : {},

  "&:hover": {
    background: "#F8FAFC",
    color: "#1A1953",
    transform: collapsed ? "scale(1.03)" : "translateX(-2px)",
    boxShadow: "0 10px 24px rgba(0,0,0,0.10)",
  },
}));

const IconWrapper = styled(Box)(() => ({
  width: 35,
  height: 35,
  borderRadius: 12,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  transition: "all 0.22s ease",
  "& .MuiSvgIcon-root": {
    fontSize: 20,
  },
}));

const Label = styled(Typography)(() => ({
  fontSize: 14,
  fontWeight: 600,
  lineHeight: 1,
  letterSpacing: "0.2px",
  whiteSpace: "nowrap",
}));

function TopNav(props: TopNavProps) {
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const { signal } = useSelector((state: RootState) => state.signalSlice);

  const permissions = auth?.permissions?.global ?? [];
  const location = useLocation();
  const openMenu = props.Open;

  const isActiveRoute = (route: string) => {
    if (route === "/") return location.pathname === "/";
    return location.pathname.startsWith(route);
  };
  const menuItems = [
    {
      label: "داشبورد",
      path: "/",
      icon: <DashboardIcon />,
      //permission: "PmSchedules.userPmScheduleList",
    },
    {
      label: "کارتابل من",
      path: "/workOrderAssignments",
      icon: <CartablIcon />,
      badge: signal?.count,
      permission: "WorkOrderAssignments.userWorkOrderAssignmentInbox",
    },
    {
      label: "مدیریت درخواست کار",
      path: "/workOrders",
      icon: <WorkOrderIcon />,
      permission: "WorkOrders.userWorkOrderList",
    },
    {
      label: "برنامه پیشگیرانه",
      path: "/pmSchedules",
      icon: <PmIcon />,
      permission: "PmSchedules.userPmScheduleList",
    },
    {
      label: "تجهیزات",
      path: "/assetsDepartment",
      icon: <AssetIcon />,
      permission: "Asset.userAssetList",
    },
    {
      label: "کارکرد تجهیزات",
      path: "/updateMeters",
      icon: <AssetMeterIcon />,
      permission: "Asset.userAssetList",
    },
    {
      label: "تعاریف پایه",
      path: "/main",
      icon: <MenuIcon />,
      permission: "PmSchedules.userPmScheduleList",
    },
  ];

  return (
    <Box
      sx={{
        px: 1.25,
        py: 1,
        display: "flex",
        flexDirection: "column",
        gap: 0.5,

        // ✅ GLOBAL RTL ALIGNMENT FIX
        direction: "rtl",
      }}
    >
      {menuItems.map((item) => {
        if (item.permission && !permissions.includes(item.permission)) {
          return null;
        }
        const active = isActiveRoute(item.path);

        return (
          <Link
            key={item.path}
            to={item.path}
            style={{ textDecoration: "none" }}
          >
            <NavItem active={active} collapsed={!openMenu}>
              <Stack
                direction="row"
                alignItems="center"
                sx={{
                  width: "100%",
                  justifyContent: openMenu ? "flex-end" : "center",
                }}
              >
                {openMenu && <Label>{item.label}</Label>}

                <IconWrapper
                  sx={{
                    mr: 1,
                    background: active
                      ? "rgba(114,136,174,0.16)"
                      : "rgba(255,255,255,0.08)",
                    color: active ? "#1A1953" : "rgba(255, 255, 255, 0.753)",
                  }}
                >
                  {item.badge ? (
                    <Badge
                      badgeContent={item.badge}
                      color="error"
                      sx={{
                        "& .MuiBadge-badge": {
                          fontSize: 10,
                          minWidth: 18,
                          height: 18,
                        },
                      }}
                    >
                      {item.icon}
                    </Badge>
                  ) : (
                    item.icon
                  )}
                </IconWrapper>
              </Stack>
            </NavItem>
          </Link>
        );
      })}
    </Box>
  );
}

export default TopNav;