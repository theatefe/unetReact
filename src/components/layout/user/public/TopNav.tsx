import React from 'react';
import Cookies from 'js-cookie';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

// MUI ******************************************************************
import {
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Typography,
  Badge,
  Box,
  Divider,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
//**************************************************************************/
import MenuIcon from '@mui/icons-material/MenuOutlined';
import CartablIcon from '@mui/icons-material/InboxOutlined';
import DashboardIcon from '@mui/icons-material/DashboardOutlined';
import WorkOrderIcon from '@mui/icons-material/AssignmentOutlined';
import PmIcon from '@mui/icons-material/ScheduleOutlined';
// import Modals
import ChangePasswordModal from '../../../ui/modals/ChangePasswordModal';
// import APIs
import LogOutApi from '../../../api/LogOut';
// redux seters
import { RootState } from './../../../redux/reducers';


function TopNav(props) {
  // redux hooks
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const { signal } = useSelector((state: RootState) => state.signalSlice);
  //const permissions = auth.userInfo.permissions;
  const token = auth.token;
  const location = useLocation();
  const [openModal, setOpenModal] = React.useState(false);
  const openMenu = props.Open;
  const styleList = !openMenu
    ? { alignItems: 'center', display: 'contents' }
    : { alignItems: '', display: '' };
  // selected Menu ********************************
  const selectedMenu = (route) => {
    return location.pathname === route ? `panel-link-row` : null;
  };
  // catch data **************************************************

  React.useEffect(() => {
  }, []);
  return (
    <List
      sx={{
        width: 260,
        height: "100vh",
        bgcolor: "#ffffff",
        borderRight: "1px solid #f0f0f0",
        px: 1.5,
        py: 1,
      }}
    >

      {[
        { label: "داشبورد", path: "/", icon: <DashboardIcon />,},
        { label: "کارتابل من", path: "/workOrderAssignments", icon: <CartablIcon />, badge: signal?.count, permission: "WorkOrderAssignments.userWorkOrderAssignmentInbox" },
        { label: "مدیریت درخواست کار", path: "/workOrders", icon: <WorkOrderIcon />, permission: "WorkOrders.userWorkOrderList" },
        { label: "مدیریت برنامه پیشگیرانه", path: "/pmSchedules", icon: <PmIcon />, permission: "PmSchedules.userPmScheduleList"},
        { label: "تعاریف پایه", path: "/main", icon: <MenuIcon /> },
      ].map((item) => {
        const active = selectedMenu(item.path);

        return (
          <Link key={item.path} to={item.path} style={{ textDecoration: "none" }}>
            <ListItemButton
              sx={(theme) => ({
                borderRadius: 2,
                mb: 0.5,
                px: 1,
                py: 1.2,
                color: active ? "#111827" : "#4b5563",
                position: "relative",
                transition: "all 0.2s ease",

                ...(active && {
                  bgcolor: alpha("#2563eb", 0.08),
                  fontWeight: 600,
                }),

                "&:hover": {
                  bgcolor: alpha("#2563eb", 0.05),
                },

                // indicator bar
                "&::before": active
                  ? {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    top: "20%",
                    height: "60%",
                    width: 3,
                    borderRadius: 4,
                    backgroundColor: "#2563eb",
                  }
                  : {},
              })}
            >
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: active ? "#2a5298" : "#9ca3af",
                }}
              >
                {item.badge ? (
                  <Badge
                    badgeContent={item.badge}
                    color="error"
                    sx={{
                      "& .MuiBadge-badge": {
                        fontSize: 10,
                        height: 18,
                        minWidth: 18,
                      },
                    }}
                  >
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: active ? 600 : 400,
                }}
              />
            </ListItemButton>
          </Link>
        );
      })}
    </List>
  );
}

export default TopNav;
