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
  IconButton,
  Typography,
  Divider,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CircularProgress from '@mui/material/CircularProgress';
// image ************************************************************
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
        }}
      >
        <Box
          sx={{
            width: "100%",
            minHeight: "100vh",
            display: "flex",
            overflow: "hidden",
          }}
        >
          {/* right */}
          <Box
            sx={{
              width: {
                xs: "100%",
                md: "42%",
              },
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: 8,
              background: "#F8FAFC",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: 460,
                background: "#fff",
                borderRadius: 6,
                p: {
                  xs: 4,
                  md: 5
                },
                boxShadow:
                  "0 20px 60px rgba(15,23,42,.08)",
                border: "1px solid #edf2f8e1"
              }}
            >
              {/* لوگو */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  mb: 3,
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 3,

                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",

                    bgcolor: "#eff2fc",

                    border: "1px solid #D6DAFF",
                  }}
                >
                  <img
                    src={logo}
                    width={34}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: 20,
                      fontWeight: 600,
                      color: "#0F172A",
                    }}
                  >
                  ورود به حساب کاربری
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 14,
                      color: "#596679",
                    }}
                  >
                    نسخه سازمانی مدیریت نگهداری و تعمیرات
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ mb: 3 }} />

              {/* فرم */}
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 430,
                  mx: "auto"
                }}
              >
                <Box
                  component="form"
                  onSubmit={loginHandler}
                >
                  {/* Username */}

                  <TextField
                    fullWidth
                    label="نام کاربری"
                    variant="outlined"
                    value={username}
                    onChange={handleChangeUsername}
                    sx={{
                      mb: 2,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 4,
                        background: "#F8FAFC",
                        transition: ".25s",
                        "& fieldset": {
                          borderColor: "#E2E8F0"
                        },
                        "&:hover fieldset": {
                          borderColor: "#818CF8",
                        },
                        "&.Mui-focused": {
                          background: "#fff",
                          borderColor: "#6366F1",
                        }
                      }
                    }}
                  />

                  {/* Password */}

                  <TextField
                    fullWidth
                    label="رمز عبور"
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={handleChangePassword}
                    sx={{
                      mb: 2,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 4,
                        background: "#F8FAFC",
                        transition: ".25s",
                        "& fieldset": {
                          borderColor: "#E2E8F0"
                        },
                        "&:hover fieldset": {
                          borderColor: "#818CF8"
                        },
                        "&.Mui-focused": {
                          background: "#fff",
                          borderColor: "#6366F1",
                        }

                      }
                    }}
                    InputProps={{
                      endAdornment: (
                        <IconButton
                          onClick={() =>
                            setShowPass(!showPass)
                          }
                        >
                          {showPass
                            ? <VisibilityOff />
                            : <Visibility />}
                        </IconButton>
                      ),
                    }}
                  />

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >

                    <Link
                      to="/forget-password"
                      style={{
                        marginRight: 8 ,
                        color: "#4C52B2",
                        textDecoration: "none",
                        fontSize: '12px',
                      }}
                    >
                      رمز عبور خود را فراموش کرده‌اید؟
                    </Link>
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    type="submit"
                    sx={{
                      height: 52,
                      borderRadius: 16,
                      fontSize: 15,
                      fontWeight: 700,
                      textTransform: "none",
                      background: "#4C52B2",
                      boxShadow:
                        "0 8px 20px rgba(91,91,214,.18)",
                      transition: "all .25s ease",
                      "&:hover": {
                        background: "#4F46E5",
                        transform: "translateY(-2px)",
                        boxShadow:
                          "0 12px 28px rgba(91,91,214,.25)",
                      },
                      "&:active": {
                        transform: "translateY(0)",
                      },
                    }}
                  >
                    {loginBtnText}
                  </Button>
                  <Divider sx={{ my: 2 }} />

                  <Box
                    display="flex"
                    justifyContent="space-between"
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      نسخه 1.1
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Carex CMMS
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
          {/* left */}
          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              width: "58%",
              position: "relative",
              overflow: "hidden",
              flexDirection: "column",
              justifyContent: "space-between",
              px: 8,
              py: 10,
              background:
                "linear-gradient(135deg,#4C52B2 0%,#6A6EBF 45%,#9189C5 100%)",

              color: "#fff",
            }}
          >
            {/* Decorative Circles */}
            <Box
              sx={{
                position: "absolute",
                top: -140,
                right: -120,
                width: 320,
                height: 320,
                borderRadius: "50%",
                bgcolor: "rgba(255,255,255,.08)",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                bottom: -100,
                left: -80,
                width: 250,
                height: 250,
                borderRadius: "50%",
                bgcolor: "rgba(255,255,255,.06)",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                bottom: 120,
                right: 80,
                width: 120,
                height: 120,
                borderRadius: "50%",
                bgcolor: "rgba(255,255,255,.05)",
              }}
            />

            {/* Header */}
            <Box sx={{ position: "relative", zIndex: 2 }}>
              <Typography
                sx={{
                  fontSize: 42,
                  fontWeight: 800,
                  letterSpacing: 1,
                }}
              >
                Carex CMMS
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                سامانه جامع مدیریت نگهداری و تعمیرات
              </Typography>

              <Typography
                sx={{
                  mt: 3,
                  maxWidth: 470,
                  lineHeight: 2.1,
                  fontSize: 15,
                  color: "rgba(255,255,255,.92)",
                }}
              >
                تمامی فرآیندهای نگهداری و تعمیرات، مدیریت تجهیزات،
                برنامه‌ریزی سرویس‌های پیشگیرانه، کنترل درخواست‌های
                تعمیراتی، مدیریت انبار قطعات و گزارش‌های مدیریتی را
                در یک سامانه یکپارچه مدیریت کنید.
              </Typography>
            </Box>

            {/* Features */}
            <Box
              sx={{
                position: "relative",
                zIndex: 2,
                display: "grid",
                gap: 2,
                mt: 6,
              }}
            >
              {[
                "مدیریت تجهیزات و دارایی‌ها",
                "ثبت و پیگیری دستورکارها",
                "نگهداری و تعمیرات پیشگیرانه (PM)",
                "گزارش‌ها و داشبوردهای مدیریتی",
              ].map((item) => (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,

                    p: 2,

                    borderRadius: 3,

                    bgcolor: "rgba(255,255,255,.12)",

                    backdropFilter: "blur(10px)",

                    border: "1px solid rgba(255,255,255,.15)",
                  }}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      bgcolor: "#34D399",
                      boxShadow: "0 0 12px #34D399",
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: 15,
                      fontWeight: 600,
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Footer */}
            <Box
              sx={{
                position: "relative",
                zIndex: 2,

                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",

                mt: 5,

                pt: 3,

                borderTop: "1px solid rgba(255,255,255,.18)",
              }}
            >
              <Typography
                sx={{
                  opacity: .85,
                  fontSize: 13,
                }}
              >
                نسخه سازمانی سیستم مدیریت نگهداری و تعمیرات
              </Typography>

              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                © Carex CMMS
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Login;
