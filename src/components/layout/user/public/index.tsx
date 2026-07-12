// @ts-nocheck
import React, { useMemo } from 'react';
import { styled, createTheme, ThemeProvider, alpha } from '@mui/material/styles';
import { Outlet, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { useSelector, useDispatch } from 'react-redux';
import rtlPlugin from 'stylis-plugin-rtl';
import { prefixer } from 'stylis';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import CssBaseline from '@mui/material/CssBaseline';
import MuiDrawer from '@mui/material/Drawer';
import Modal from "@mui/material/Modal";
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import TextField from "@mui/material/TextField";
import LoadingButton from "@mui/lab/LoadingButton";
import SendIcon from "@mui/icons-material/Send";
import Button from "@mui/material/Button";
import CancelIcon from "@mui/icons-material/Cancel";
import LanguageIcon from "@mui/icons-material/Language";
import { useTranslation } from "react-i18next";
import {
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
// import Badge from "@mui/material/Badge";
import Container from '@mui/material/Container';
// import Link from "@mui/material/Link";
import MenuIcon from '@mui/icons-material/Menu';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

// import NotificationsIcon from "@mui/icons-material/Notifications";
import TopNav from './TopNav';
import AppBar from './AppBar';
import MobileMenu from './MobileMenu';
import Footer from '../../common/Footer';
import HeaderMobile from '../../common/HeaderMobile';
import { FromInt } from '../../../helpers/NumberTools';
import ChangePasswordModal from '../../../ui/modals/ChangePasswordModal';

// redux seters
import { setAuth } from '../../../redux/reducers/user';
import { RootState } from '../../../redux/reducers';

import PageSize from '../../../helpers/PageSize';
// import APIs
import LogOutApi from '../../../api/LogOut';
import UpdatePasswordApi from '../../../api/ChangePassword';
// images
import logo from '../../../../assets/image/logo.png';
// component translate
import { rtlCache } from "../../../../theme/rtlCache";
import { ltrCache } from "../../../../theme/ltrCache";
import { getTheme } from "../../../../theme/theme";
import { Padding } from '@mui/icons-material';

const drawerWidth = 220;
const collapsedWidth = 10;

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open" && prop !== "isRTL",
})(({ theme, open, isRTL }) => ({
  width: open ? drawerWidth : collapsedWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",

  "& .MuiDrawer-paper": {
    width: open ? drawerWidth : collapsedWidth,

    background: `
      linear-gradient(
        180deg,
        #2c2c5c 0%,
        #3f3f8c 45%,
        #4c52b2 100%
      )
    `,

    color: "#fff",

    border: "none",

    borderRadius: isRTL
      ? "24px 0 0 24px"
      : "0 24px 24px 0",

    margin: "12px",

    height: "calc(100vh - 24px)",

    overflowX: "hidden",

    boxShadow: `
      0 10px 35px rgba(15,23,42,.25),
      inset 0 1px 0 rgba(255,255,255,.05)
    `,

    transition: theme.transitions.create("width", {
      duration: 250,
    }),
  },
}));

const SidebarHeader = styled(Box)(() => ({
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "18px 12px 14px",
  minHeight: 110,

  "&::before": {
    content: '""',
    position: "absolute",
    width: 92,
    height: 92,
    borderRadius: "50%",
    border: "2px solid rgba(255,255,255,0.18)",
    borderTopColor: "rgba(255,255,255,0.95)",
    borderLeftColor: "rgba(255,255,255,0.35)",
    borderRightColor: "rgba(255,255,255,0.35)",
    borderBottomColor: "rgba(255,255,255,0.95)",
    boxShadow: "0 0 18px rgba(255,255,255,0.28)",
    filter: "drop-shadow(0 0 10px rgba(255,255,255,0.18))",
    transform: "rotate(-20deg)",
  },
}));

const LogoCircle = styled(Box)(() => ({
  position: "relative",
  width: 75,
  height: 75,
  borderRadius: "50%",
  display: "grid",
  placeItems: "center",
  background: "rgba(255, 255, 255, 0.973)",
  border: "1px solid rgba(255,255,255,0.24)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 10px 25px rgba(0,0,0,0.25)",
  backdropFilter: "blur(8px)",
  zIndex: 1,

  "& img": {
    width: 55,
    height: 55,
    objectFit: "contain",
  },
}));
const ContainerMain = styled(Container, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  minWidth: "100%",
  minHeight: "100vh",
  backgroundColor: "#F8FAFC",
  boxSizing: "border-box",
  maxWidth: "100% !important",
  paddingLeft: 0,
  paddingRight: 0,
  ...(open && {
    minWidth: `calc(100% - ${drawerWidth}px)`,

    ...(theme.direction === "rtl"
      ? { marginRight: `${drawerWidth}px` }
      : { marginLeft: `${drawerWidth}px` }),
  }),
}));

function PublicLayout() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "fa";
  const { width } = PageSize();
  // redux hooks
  const { auth } = useSelector((state: RootState) => state.userAuth);
  const userInfo = auth?.userInfo;
  const token = auth.token;
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(true);
  const [mobileView, setMobileView] = React.useState(false);
  const [isOpenMobileMenu, setIsOpenMobileMenu] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(false);
  // drop down
  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  // update password
  const handleOpenModal = () => { setOpenModal(true); handleMenuClose() }
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const toggleDrawer = () => {
    setOpen((prevOpen) => !prevOpen);
  };
  // logout ****************************************
  const logOut = async () => {
    const result = await LogOutApi(token);
    if (result.status === 204) {
      Cookies.remove('user');
      dispatch(
        setAuth({
          token: null,
          userInfo: null,
          refreshToken: null,
          isAuthenticated: false,
        }),
      );
      navigate('/');
    }
  };
  // useEffect ********************************************
  React.useEffect(() => {
    width < 768 ? setMobileView(true) : setMobileView(false);
  }, [width]);
  return (
    <>
      {mobileView ? (
        <>
          <MobileMenu
            setIsOpenMobileMenu={setIsOpenMobileMenu}
            isOpenMobileMenu={isOpenMobileMenu}
            logOut={logOut}
          />
          <div className="container-fluid d-md-none d-block" id="page-wrap">
            <div className="row">
              <div className="col-12 ">
                <HeaderMobile setIsOpenMobileMenu={setIsOpenMobileMenu} />
                <div className="row">
                  <div className="col-sm-1 d-sm-block d-none"></div>
                  <div className="col-12 col-sm-10 mt-2 mb-5 pb-5" dir="rtl">
                    <CacheProvider
                      value={
                        i18n.language === "fa"
                          ? cacheRtl
                          : cacheLtr
                      }
                    >
                      <Outlet />
                    </CacheProvider>
                  </div>
                  <div className="col-sm-1 d-sm-block d-none"></div>
                </div>
              </div>
            </div>
            <Footer logOut={logOut} setIsOpenMobileMenu={setIsOpenMobileMenu} />
          </div>
        </>
      ) : (
        <div className="d-md-block d-none">
          <CacheProvider value={isRTL ? rtlCache : ltrCache}>
            <ThemeProvider theme={getTheme(i18n.language)}>
              <div dir={isRTL ? "rtl" : "ltr"} style={{ backgroundColor: '#F8FAFC' }}>
                <Box
                  sx={{
                    display: "flex",
                    backgroundColor: '#F8FAFC',
                  }}
                >
                  <CssBaseline />
                  {/* نوار بالایی  بروزرسانی*/}
                  <AppBar
                    open={open}
                    toggleDrawer={toggleDrawer}
                    anchorEl={anchorEl}
                    handleMenuOpen={handleMenuOpen}
                    handleMenuClose={handleMenuClose}
                    handleOpenModal={handleOpenModal}
                    logOut={logOut}
                    userInfo={userInfo}
                  />
                  {/* منو سمت چپ */}
                  <Drawer
                    variant="permanent"
                    isRTL={isRTL}
                    anchor={isRTL ? "right" : "left"}
                    className="menuBig"
                    sx={{
                      flexShrink: 0,
                      transition: "width 0.3s ease",
                      "& .MuiDrawer-paper": {
                        width: open ? 210 : 0,
                        transition: "width 0.3s ease",
                        overflowX: "hidden",
                      },
                    }}
                  >
                    <SidebarHeader>
                      <LogoCircle>
                        <img src={logo} alt="logo" />
                      </LogoCircle>
                    </SidebarHeader>

                    <Divider sx={{ borderColor: "rgba(255,255,255,0.12)" }} />

                    <TopNav Open={open} logOut={logOut} />
                  </Drawer>

                  {/* محتوای اصلی */}
                  <Box
                    component="main"
                    sx={{
                      backgroundColor: "#F8FAFC",
                      flexGrow: 1,
                      height: "100vh",
                      width: '100%',
                      overflowY: "auto",
                      mt: 1,
                      pb: 2,
                      // hide scrollbar
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",

                      "&::-webkit-scrollbar": {
                        width: 0,
                        display: "none",
                      },
                    }}
                  >
                    <ContainerMain open={open} theme={getTheme(i18n.language)}>
                      <div className="row justify-content-center dash-content mt-3 pt-5">
                        <Outlet />
                      </div>
                    </ContainerMain>
                  </Box>
                </Box>
                <ChangePasswordModal token={auth.token} openModal={openModal} setOpenModal={setOpenModal} userInfo={userInfo} />
              </div>
            </ThemeProvider>
          </CacheProvider>
        </div>
      )}
    </>
  );
}

export default PublicLayout;
