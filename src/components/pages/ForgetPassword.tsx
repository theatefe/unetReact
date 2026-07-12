import React from "react";
import { useDispatch } from 'react-redux';
// MUI ***************************************************************
import { createTheme, ThemeProvider } from '@mui/material/styles';
import {
  Box,
  Paper,
  Typography,
} from "@mui/material";
// image *************************************************************
import logo from '../../assets/image/logo.png';
// redux seters *****************************************************
import { setMetaData, setIsLoading } from '../redux/reducers/page';
const theme = createTheme();

const ChangePasswordPage = () => {
  // redux
  const dispatch = useDispatch();
  // useEffect
  React.useEffect(() => {
    dispatch(
      setMetaData({
        title: 'Carex - ForgetPassword',
        description: 'ForgetPassword Page',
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
          radial-gradient(circle at top right, rgba(37,99,235,.15), transparent 35%),
          radial-gradient(circle at bottom left, rgba(59,130,246,.12), transparent 35%),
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
            بازیابی رمز عبور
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
            لطفا جهت بازیابی رمز عبور خود، با داخلی 114 تماس بگیرید.
          </Typography>
        </Paper>
      </Box>
    </ThemeProvider>
  );
};

export default ChangePasswordPage;
