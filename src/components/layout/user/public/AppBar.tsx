import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  Menu,
  MenuItem,
  useTheme,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LanguageIcon from "@mui/icons-material/Language";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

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
  }, [userInfo?.name, userInfo?.lastName]);

  // ✅ language menu state
  const [langAnchor, setLangAnchor] =
    React.useState<null | HTMLElement>(null);

  const openLangMenu = Boolean(langAnchor);

  const handleLangOpen = (
    e: React.MouseEvent<HTMLElement>
  ) => setLangAnchor(e.currentTarget);

  const handleLangClose = () =>
    setLangAnchor(null);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    handleLangClose();
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: "#F8FAFC",
        borderBottom: "1px solid #3f3f8c",
        color: "#111827",
        width: "100%",

        ...(open && {
          width: `calc(100% - ${drawerWidth}px)`,
          ...(isRtl
            ? { marginRight: `${drawerWidth}px` }
            : { marginLeft: `${drawerWidth}px` }),
        }),
      }}
    >
      <Toolbar
        sx={{
          minHeight: 60,
          display: "flex",
          justifyContent: "space-between",
          px: 2,
        }}
      >
        {/* LEFT SIDE */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <IconButton
            onClick={handleMenuOpen}
            sx={{
              color: "#111844",
              fontSize: 14,
            }}
          >
            <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
              {fullName}
            </Typography>
            <ArrowDropDownIcon />
          </IconButton>
        </Box>

        {/* RIGHT SIDE */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 600,
              color: "#2c2c5c",
            }}
          >
            اکسیرپویان
          </Typography>

          <IconButton
            onClick={toggleDrawer}
            size="small"
            sx={{ color: "#3f3f8c" }}
          >
            {open ? (
              isRtl ? (
                <ChevronLeftIcon />
              ) : (
                <ChevronRightIcon />
              )
            ) : (
              <MenuIcon />
            )}
          </IconButton>
        </Box>
      </Toolbar>

      {/* USER MENU */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <MenuItem onClick={handleOpenModal}>
          <VpnKeyIcon
            fontSize="small"
            style={{ marginInlineEnd: 8 }}
          />
          تغییر رمز عبور
        </MenuItem>

        <MenuItem
          onClick={logOut}
          sx={{ color: "error.main" }}
        >
          <ExitToAppIcon
            fontSize="small"
            style={{ marginInlineEnd: 8 }}
          />
          خروج
        </MenuItem>
      </Menu>
    </AppBar>
  );
}