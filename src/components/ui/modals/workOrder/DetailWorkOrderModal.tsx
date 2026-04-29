import React from 'react';
// API *************************************************
import GetOneWorkOrderApi from '../../../api/WorkOrder/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
// UI ********************************************************
import { jalaliDateWithTime } from './../../../helpers/convertDate.helper';
// redux seters **********************************************

// STYLE MODAL
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {
    xs: '90%',
    sm: '70%',
    md: 500,
  },
  maxHeight: '90vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  boxShadow: 8,
  p: 2,
  borderRadius: 2,
};

const CreateWorkOrderModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list
  } = props;
  // HOOKS FORM **********************************************
  const [data, setData] = React.useState(null);
  const [statusStyle, setStatusStyle] = React.useState(null);
  // GET get WorkOrder ***************************************
  const getWorkOrder = async () => {
    if (id) {
      try {
        const order = await GetOneWorkOrderApi(token, id);
        if (order.status === 200) {
          setData(order.data);
          if (order.data) {
            const style = statusStyles[order?.data?.statusName];
            setStatusStyle(style);
          }
        } else {
          toast.ErrorNotify(order.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading order:", error);
        setOpenModal(false);
      }
    }
  }
  // HANDLE CLOSE **********************************************
  const handleCancel = () => {
    setData(null);
    setOpenModal(false);
    list();
  };
  // Status Style Map *********************************
  const statusStyles = {
    New: { text: "ارسال‌شده", class: "bg-primary text-white" },
    Pending: { text: "درحال‌بررسی", class: "bg-warning text-dark" },
    InProgress: { text: "درحال انجام", class: "bg-info text-dark" },
    Completed: { text: "تکمیل شده", class: "bg-success text-white" },
    Closed: { text: "بسته‌شده", class: "bg-secondary text-white" },
    Rejected: { text: "رد شده", class: "bg-danger text-white" }
  };
  // USE EFFECT ***********************************************
  React.useEffect(() => {
    getWorkOrder();
  }, [id]);
  // RETURN **************************************************
  return (
    <Modal open={openModal}>
      <Box
        sx={style}
        justifyContent="center" alignItems="center"
      >
        {/* header */}
        <Typography variant="h6" fontWeight="bold">
          جزئیات درخواست <span className={`badge bg-warning rounded-pill py-1 ${statusStyle?.class || "bg-dark text-white"}`}>{statusStyle?.text}</span>
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={2}>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              عنوان
            </Typography>
            <Typography variant="body1">
              {data?.title}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              اولویت
            </Typography>
            <Typography variant="body1">
              {data?.priorityCode}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              تجهیز
            </Typography>
            <Typography>{data?.asset?.name}</Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              دپارتمان
            </Typography>
            <Typography>{data?.department?.name}</Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              شروع بازه درخواست انجام کار
            </Typography>
            <Typography>{jalaliDateWithTime(data?.plannedStart)}</Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
             پایان بازه درخواست انجام کار
            </Typography>
            <Typography>{jalaliDateWithTime(data?.plannedEnd)}</Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary">
              توضیحات
            </Typography>

            <Box
              sx={{
                mt: 1,
                p: 1.5,
                bgcolor: "#f7f7f7",
                borderRadius: 2,
              }}
            >
              <Typography variant="body2">
                {data?.description || "بدون توضیحات"}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        <Grid
          item
          xs={6}
          display="flex"
          justifyContent="flex-end"
          alignItems="flex-end"
        >
          <Button
            className="float-left"
            variant="contained"
            endIcon={<CancelIcon />}
            color="error"
            onClick={() => {
              handleCancel();
            }}
          >
            انصراف
          </Button>
        </Grid>
      </Box>
    </Modal>
  );
};
export default CreateWorkOrderModal;
