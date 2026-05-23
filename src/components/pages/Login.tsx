import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import Cookies from 'js-cookie';
// MUI ***************************************************************
import { createTheme, ThemeProvider } from '@mui/material/styles';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  IconButton
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CircularProgress from '@mui/material/CircularProgress';
// image *************************************************************
import logo from '../../assets/image/logo-login.png';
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
  const canvasRef = useRef(null);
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
      const newCount = (result.data.filter((item) => item.workOrderStatusName === 'New'));
      dispatch(setSignal(newCount.length))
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
      Cookies.set('user', result.data.token, { expires: 7 });
      Cookies.set('refreshToken', result.data.refreshToken, { expires: 7 });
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
      setLoginBtnText(result.data.error);
      setTimeout(() => setLoginBtnText('ورود'), 1500);
    }
  };
  // useEffect
  React.useEffect(() => {

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const points = Array.from({ length: 80 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4
    }));

    function draw() {

      ctx.clearRect(0, 0, w, h);

      points.forEach((p, i) => {

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.fill();

        for (let j = i + 1; j < points.length; j++) {

          const q = points[j];

          const dist = Math.hypot(p.x - q.x, p.y - q.y);

          if (dist < 140) {

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);

            ctx.strokeStyle = `rgba(255,255,255,${1 - dist / 140})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

      });

      requestAnimationFrame(draw);
    }

    draw();

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);

  }, []);
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'مدار – ورود به حساب کاربری',
        description: 'ورود به حساب کاربری',
      }),
    );
    setTimeout(() => dispatch(setIsLoading(false)), 300);
  }, []);
  // return
  return (
    <ThemeProvider theme={theme}>
      <div style={{ minHeight: '100vh' }}>
        <Box sx={{ minHeight: "100vh", display: "flex" }}>
          {/* بخش راست با افکت شبکه */}
          <Box
            sx={{
              flex: 1,
              background: "paper",
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              alignItems: "center",
              color: "white",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* کارت فرم */}
            <Paper
              elevation={5}
              sx={{
                position: "relative",
                zIndex: 2,
                width: "100%",
                maxWidth: 400,
                p: 5,
                borderRadius: 3,
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
              }}
            >
              <Typography variant="h5" fontWeight="bold" textAlign="center" mb={1} color="#2d3748">
                ورود به حساب کاربری
              </Typography>
              <Typography variant="body2" textAlign="center" mb={3} color="#718096">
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
                  dir="rtl"
                  inputProps={{
                    style: { textAlign: "left" },
                  }}
                  InputLabelProps={{
                    sx: {
                      right: 0,
                      left: "auto",
                      transformOrigin: "top right",
                      textAlign: "right",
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
                  onChange={handleChangePassword}
                  dir="rtl"
                  inputProps={{
                    style: { textAlign: "left" },
                  }}
                  InputLabelProps={{
                    sx: {
                      right: 0,
                      left: "auto",
                      transformOrigin: "top right",
                      textAlign: "right",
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
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 3,
                    height: 46,
                    borderRadius: 2,
                    fontWeight: "bold",
                    background: "#2a5298",
                    "&:hover": {
                      background: "#1e3c72",
                    },
                  }}
                >
                  {loginBtnText}
                </Button>

                <Typography
                  variant="body2"
                  textAlign="center"
                  mt={3}
                  color="#64748b"
                >
                  رمز عبور را فراموش کرده‌اید؟
                  <Link
                    to="/forget-password"
                    style={{
                      marginRight: 6,
                      color: "#2a5298",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    بازیابی رمزعبور
                  </Link>
                </Typography>
              </Box>
            </Paper>
          </Box>
          {/* بخش چپ برند یا گرافیک ثابت */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: 3,
              position: "relative",
              overflow: "hidden",
              background:
                "linear-gradient(140deg,#1e3b72 0%,#2a5298 50%,#4facfe 100%)",
            }}
          >
            {/* Canvas برای افکت */}
            <canvas
              ref={canvasRef}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 1,
              }}
            />
            <Box textAlign="center">
              <img src={logo} width={250} />
              {/* <Typography variant="h2" fontWeight="bold" className="text-white">
                مدار
              </Typography> */}
              <Typography variant="h5" fontWeight="bold" className="text-white">
                نرم افزار تعمیر و نگهداری تجهیزات شرکت اورانوس
              </Typography>
            </Box>
          </Box>
        </Box>
      </div>
    </ThemeProvider>
  );
};

export default Login;
