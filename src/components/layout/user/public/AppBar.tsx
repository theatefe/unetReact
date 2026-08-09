import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Badge,
  Stack,
  Breadcrumbs,
  useTheme,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";

import VpnKeyRoundedIcon from "@mui/icons-material/VpnKeyRounded";
import ExitToAppRoundedIcon from "@mui/icons-material/ExitToAppRounded";

import i18n from "../../../../i18n";

const drawerWidth = 225;

type Props = {
  open: boolean;
  toggleDrawer: () => void;
  anchorEl: HTMLElement | null;
  handleMenuOpen: (e: React.MouseEvent<HTMLElement>) => void;
  handleMenuClose: () => void;
  handleOpenModal: () => void;
  logOut: () => void;
  userInfo?: {
    name?: string;
    lastName?: string;
  };
};

export default function DashboardAppBar({
  open,
  toggleDrawer,
  anchorEl,
  handleMenuOpen,
  handleMenuClose,
  handleOpenModal,
  logOut,
  userInfo,
}: Props) {
  const theme = useTheme();

  const isRtl = theme.direction === "rtl";

  const fullName = React.useMemo(() => {
    return [userInfo?.name, userInfo?.lastName]
      .filter(Boolean)
      .join(" ");
  }, [userInfo]);

  const [langAnchor, setLangAnchor] =
    React.useState<HTMLElement | null>(null);

  const openLang = Boolean(langAnchor);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setLangAnchor(null);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background:
            "linear-gradient(135deg, rgba(248, 249, 252, 0.849), rgba(241,245,249,.88))",
          backdropFilter:
            "blur(18px)",
          color: "#0F172A",
          borderBottom:
            "1px solid rgba(148,163,184,.25)",

          boxShadow:
            "0 8px 30px rgba(15,23,42,.06)",

          transition: "all .3s",

          ...(open && {
            width: `calc(100% - ${drawerWidth}px)`,

            ...(isRtl
              ? {
                mr: `${drawerWidth}px`
              }
              :
              {
                ml: `${drawerWidth}px`
              })
          })
        }}
      >

        <Toolbar
          sx={{
            height: 65,
            px: 3,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {/* RIGHT SIDE */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
          >
            {/* User */}
            <Box
              onClick={handleMenuOpen}

              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,

                cursor: "pointer",

                px: 1,

                py: .5,

                borderRadius: 2,

                "&:hover": {
                  background: "#F8FAFC"
                }
              }}
            >


              <Avatar
                sx={{
                  width: 38,
                  height: 38,

                  bgcolor: "#3F3F8C",

                  fontSize: 14,

                  fontWeight: 700
                }}
              >

                {
                  fullName?.charAt(0)
                  ||
                  "U"
                }

              </Avatar>




              <Box
                sx={{
                  display: {
                    xs: "none",
                    md: "block"
                  }
                }}
              >

                <Typography
                  fontSize={13}
                  fontWeight={700}
                >

                  {fullName}

                </Typography>


                <Typography
                  fontSize={11}
                  color="#64748B"
                >

                  مدیر سیستم

                </Typography>


              </Box>



              <ArrowDropDownIcon
                fontSize="small"
              />


            </Box>

            {/* Notification */}
            {/* <IconButton
              sx={{
                width: 40,
                height: 40,

                borderRadius: 2,

                color: "#475569",

                "&:hover": {
                  background: "#F8FAFC"
                }
              }}
            >

              <Badge
                badgeContent={3}
                color="error"
              >

                <NotificationsNoneRoundedIcon />

              </Badge>

            </IconButton> */}


            {/* Language */}
            <IconButton
              onClick={(e) =>
                setLangAnchor(e.currentTarget)
              }

              sx={{
                width: 40,
                height: 40,

                borderRadius: 2,

                color: "#475569",

                "&:hover": {
                  background: "#F8FAFC"
                }
              }}
            >

              <LanguageRoundedIcon />

            </IconButton>


          </Stack>


          {/* LEFT SIDE */}
          <Stack
            direction="row"
            alignItems="center"
          >
            {/* Brand */}
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
            >

              <Box>
                <Typography
                  fontWeight={700}
                  fontSize={15}
                >
                  اکسیرپویان
                </Typography>

              </Box>
            </Stack>
            {/* Drawer Button */}
            <IconButton
              onClick={toggleDrawer}
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                color: "#334155",

                "&:hover": {
                  background: "#F1F5F9"
                }
              }}
            >

              {
                open
                  ?
                  (
                    isRtl
                      ?
                      <ChevronLeftIcon />
                      :

                      <ChevronRightIcon />
                  )
                  :
                  <MenuIcon />
              }

            </IconButton>
          </Stack>

        </Toolbar>

      </AppBar>





      {/* USER MENU */}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}

        anchorOrigin={{
          vertical: "bottom",
          horizontal: isRtl ? "left" : "right"
        }}

        transformOrigin={{
          vertical: "top",
          horizontal: isRtl ? "left" : "right"
        }}

        PaperProps={{
          sx: {
            mt: 1,

            minWidth: 220,

            borderRadius: 2,

            border:
              "1px solid #E2E8F0",

            boxShadow:
              "0 12px 30px rgba(15,23,42,.12)"
          }
        }}
      >


        <Box
          sx={{
            px: 2,
            py: 1.5
          }}
        >

          <Typography
            fontWeight={700}
            fontSize={14}
          >
            {fullName}
          </Typography>


          <Typography
            fontSize={12}
            color="#64748B"
          >
            Administrator
          </Typography>


        </Box>


        <Divider />


        <MenuItem
          onClick={handleOpenModal}
          sx={{
            gap: 1.5,
            py: 1.3
          }}
        >

          <VpnKeyRoundedIcon
            fontSize="small"
          />

          تغییر رمز عبور

        </MenuItem>



        <MenuItem
          onClick={logOut}

          sx={{
            gap: 1.5,
            py: 1.3,
            color: "error.main"
          }}
        >

          <ExitToAppRoundedIcon
            fontSize="small"
          />

          خروج

        </MenuItem>


      </Menu>

      {/* LANGUAGE MENU */}

      <Menu
        anchorEl={langAnchor}
        open={Boolean(langAnchor)}
        onClose={() =>
          setLangAnchor(null)
        }

        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left"
        }}

        PaperProps={{
          sx: {
            mt: 1,
            borderRadius: 2,
            minWidth: 130
          }
        }}
      >

        <MenuItem
          onClick={() => {
            changeLanguage("fa")
          }}
        >
          فارسی
        </MenuItem>


        <MenuItem
          onClick={() => {
            changeLanguage("en")
          }}
        >
          English
        </MenuItem>


      </Menu>

    </>
  );
}
