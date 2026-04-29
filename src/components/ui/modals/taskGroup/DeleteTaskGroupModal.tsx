import React from 'react';
// API *************************************************
import DeleteTaskGroupApi from '../../../api/TaskGroup/Delete';
import GetTaskGroupApi from '../../../api/TaskGroup/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import LoadingButton from '@mui/lab/LoadingButton';
import DeleteIcon from '@mui/icons-material/Delete';
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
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
    md: 700,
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
  borderRadius: 2,
};

const DeleteTaskGroupModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **********************************************
  const [task, setTask] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // SUBMIT **************************************************
  const handleDeleteTaskGroup = async () => {
    if (id) {
      //updated
      const deleted = await DeleteTaskGroupApi(token, id);
      if (deleted.status === 200) {
        toast.SuccessNotify('گروه مورد نظر با موفقیت حذف شد');
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify('حذف این گروه امکان‌پذیر نیست');
        handleCancel();
        setSending(false);
        list();
      }
    }
  };
  // GET Task GROUP ************************************************
  const getTaskGroup = async () => {
    if (id) {
      try {
        const task = await GetTaskGroupApi(token, id);
        if (task.status === 200) {
          setTask(task.data);
        } else {
          toast.ErrorNotify(task.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading task:", error);
        setOpenModal(false);
      }
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
  };
  // USE EFFECT ********************************************
  React.useEffect(() => {
    getTaskGroup();
  }, [id]);
  // RETURN ************************************************
  return (
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} justifyContent="center" alignItems="center">
        <Grid item xs={12} md={12} alignItems="center">
          <Typography variant="h6" gutterBottom>
            {`حذف گروه`}
          </Typography>
        </Grid>
        <hr />
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف گروه   <span className='text-danger'>{task?. name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Grid item xs={12} sx={{ mx: 'auto', p: 1 }}>
            <hr />
          </Grid>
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
              color="error"
              type="submit"
              startIcon={<DeleteIcon />}
              loading={sending}
              loadingPosition="start"
              variant="contained"
              disabled={sending}
              onClick={() => handleDeleteTaskGroup()}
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
              color="inherit"
              endIcon={<CancelIcon />}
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
export default DeleteTaskGroupModal;
