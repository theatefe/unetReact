import React from 'react';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Divider from '@mui/material/Divider';
import LoadingButton from '@mui/lab/LoadingButton';
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
import SendIcon from '@mui/icons-material/Send';
// UI ********************************************************
import { georgianDate, jalaliDate } from './../../../helpers/convertDate.helper';
import { ToInt } from './../../../helpers/NumberTools';
// MUi Icon ****************************************************
// Formik & yup ************************************************
// UI     ******************************************************
import DatePickersInput from '../../formElement/DatePickerInput';
// redux seters ************************************************

// STYLE MODAL
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {
    xs: '95%',
    sm: 600,
    md: 800,
  },
  height: 'auto',
  maxHeight: '90vh',
  overflowY: {
    xs: 'auto',
    sm: 'auto',
    md: 'visible',
  },
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 3,
  borderRadius: 3,
};

const ReportDepartmentModal = (props) => {
  const {
    list,
    openModal,
    setOpenModal,
  } = props;

  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [selectedStartDate, setSelectedStartDate] = React.useState<Date>();
  const [selectedEndDate, setSelectedEndDate] = React.useState<Date>();
  // HANDLE CLOSE ********************************************
  const handleCancel = () => {
    setOpenModal();
  };
  // SUBMIT ******************************************************
  const handleSubmit = async () => {
    setSending(true);
    const startedDate = georgianDate(ToInt(selectedStartDate));
    const endedDate = georgianDate(ToInt(selectedEndDate));
    await list(startedDate, endedDate);
    setSending(false);
    setSelectedStartDate(null);
    setSelectedEndDate(null);
    setOpenModal(false);
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
  }, [openModal]);
  // RETURN **************************************************
  return (
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} justifyContent="center" alignItems="center">
        <Grid item xs={12} md={12} alignItems="center">
          <Typography variant="h6" gutterBottom>
            {`فیلتر گزارش دستورکار دپارتمان ها `}
          </Typography>
        </Grid>
        <hr />
        <Grid container spacing={1} justifyContent="center" alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} md={6}>
            <DatePickersInput
              setSelectedDate={(date: Date) => setSelectedStartDate(date)}
              selectedDate={selectedStartDate}
              fullWidth
              label="شروع بازه زمانی"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <DatePickersInput
              setSelectedDate={(date: Date) => setSelectedEndDate(date)}
              selectedDate={selectedEndDate}
              fullWidth
              label="پایان بازه زمانی"
            />
          </Grid>
        </Grid>
        <Grid item xs={12} sx={{ mx: 'auto', p: 0 }}>
          <hr />
        </Grid>
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Grid item xs={6}>
            <LoadingButton
              size="medium"
              color="success"
              type="submit"
              startIcon={<SendIcon />}
              loading={sending}
              loadingPosition="start"
              variant="contained"
              disabled={sending}
              onClick={handleSubmit}
            >
              تایید
            </LoadingButton>
          </Grid>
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
                setSending(false);
              }}
            >
              انصراف
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Modal>
  );
};
export default ReportDepartmentModal;
