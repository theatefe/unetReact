import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from 'react-redux';
import Cookies from 'js-cookie';
// MUI ***************************************************************
import { createTheme, ThemeProvider } from '@mui/material/styles';
import {
  Box,
  Paper,
  Button,
  TextField,
  Typography,
  IconButton
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CircularProgress from '@mui/material/CircularProgress';
// image *************************************************************
import logo from '../../assets/image/logo.png';
// Api***************************************************************
import LoginApi from './../api/Login';
import GetWorkOrderInbox from './../api/WorkOrderAssignment/Inbox';
// redux seters *****************************************************
import { setAuth } from '../redux/reducers/user';
import { setSignal } from "../redux/reducers/signal";
import { setMetaData, setIsLoading } from '../redux/reducers/page';

const Wating = () => (
  <CircularProgress size="24px" color="inherit" />
);
const theme = createTheme();

const Login = () => {
  const [loginBtnText, setLoginBtnText] = useState<string | JSX.Element>('ورود');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showPass, setShowPass] = useState(false);
  // redux
  const dispatch = useDispatch();
  // handle change username
  const handleChangeUsername = (e) => {
    setUsername(e.target.value);
  };
  // handle change password
  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };
  // get inbox count
  const getInboxCount = async (token) => {
    if (token) {
      const result = await GetWorkOrderInbox(token);
      const unseen = (result.data.filter((item) => item.isSeen === false));
      dispatch(setSignal(unseen.length))
    }
  }
  //login function
  const loginHandler = async (event) => {
    event.preventDefault();
    if (password.length < 3 || username.length < 3) {
      setLoginBtnText('نام کاربری و رمز عبور صحیح نیست');
      setTimeout(() => setLoginBtnText('ورود'), 1500);
      return;
    }
    setLoginBtnText(<Wating />);
    const result = await LoginApi(username, password);
    if (result.status === 200) {
      Cookies.set('user', result.data.token, { expires: 2 / 24 });
      Cookies.set('refreshToken', result.data.refreshToken, { expires: 2 / 24 });
      dispatch(
        setAuth({
          token: result.data.token,
          refreshToken: result.data.refreshToken,
          userInfo: result.data.userInfo,
          permissions: result.data.permissions,
          isAuthenticated: true,
        }),
      );
      getInboxCount(result.data.token);
    } else {
      setLoginBtnText("نام کاربری یا رمز عبور اشتباه است");
      setUsername('');
      setPassword('');
      setShowPass(false);
      setTimeout(() => setLoginBtnText('ورود'), 1500);
    }
  };
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - Login',
        description: 'Carex Login Page',
      }),
    );
    setTimeout(() => dispatch(setIsLoading(false)), 300);
  }, []);
  // return
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,

          background: `
          radial-gradient(circle at top right, #6a6ebf83, transparent 35%),
          radial-gradient(circle at bottom left, #9189c57d, transparent 35%),
          #F8FAFC
        `,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 430,

            p: {
              xs: 3,
              sm: 5,
            },

            borderRadius: 6,

            background: "rgba(255,255,255,.85)",

            backdropFilter: "blur(20px)",

            border: "1px solid rgba(255,255,255,.4)",

            boxShadow: `
            0 20px 60px rgba(15,23,42,.08),
            0 8px 24px rgba(15,23,42,.05)
          `,
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 3,
            }}
          >
            <img
              src={logo}
              alt="Logo"
              style={{
                width: 95,
                height: "auto",
              }}
            />
          </Box>

          {/* Title */}
          <Typography
            align="center"
            variant="h5"
          >
            ورود به حساب کاربری
          </Typography>

          <Typography
            align="center"
            sx={{
              mt: 1,
              mb: 4,
              color: "#64748b",
              fontSize: 14,
            }}
          >
            اطلاعات حساب کاربری خود را وارد کنید
          </Typography>

          <Box component="form" onSubmit={loginHandler}>
            <TextField
              fullWidth
              variant="standard"
              margin="normal"
              label="نام کاربری"
              name="username"
              value={username}
              onChange={handleChangeUsername}
              dir="ltr"
              inputProps={{
                style: { textAlign: "left" },
              }}
              InputLabelProps={{
                sx: {
                  left: 0,
                  right: "auto",
                  transformOrigin: "top left",
                  textAlign: "left",
                },
              }}
            />
            <TextField
              fullWidth
              variant="standard"
              margin="normal"
              label="رمز عبور"
              type={showPass ? "text" : "password"}
              name="password"
              value={password}
              onChange={handleChangePassword}
              dir="rtl"
              inputProps={{
                style: { textAlign: "left" },
              }}
              InputLabelProps={{
                sx: {
                  left: 0,
                  right: "auto",
                  transformOrigin: "top left",
                  textAlign: "left",
                },
              }}
              InputProps={{
                endAdornment: (
                  <IconButton onClick={() => setShowPass(!showPass)}>
                    {showPass ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                ),
              }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{
                mt: 4,
                height: 52,
                borderRadius: 3,

                fontSize: 15,
                fontWeight: 700,
                textTransform: "none",

                background:
                  "linear-gradient(135deg, #4c52b2 0%, #9189c5 45%, #b5a6c9 75%, #2c2c5c53 100%)",

                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,.15)",
                boxShadow:
                  "0 12px 30px rgba(76,82,178,.35)",

                transition: "all .3s ease",

                "&:hover": {
                  background:
                    "linear-gradient(135deg, #9189c5 0%, #6a6ebf 35%, #4c52b2 65%, #3f3f8c 100%)",
                  transform: "translateY(-2px)",
                  boxShadow:
                    "0 18px 40px rgba(63,63,140,.45)",
                },

                "&:active": {
                  transform: "translateY(0)",
                },
              }}
            >
              {loginBtnText}
            </Button>

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 3,
              }}
            >
              <Link
                to="/forget-password"
                style={{
                  color: "#3f3f8c",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                رمز عبور خود را فراموش کرده‌اید؟
              </Link>
            </Box>
          </Box>
        </Paper>
      </Box>
    </ThemeProvider>
  );
};

export default Login;
