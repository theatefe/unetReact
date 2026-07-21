import React from 'react';
// API *************************************************
import DeleteTaskGroupApi from '../../../api/TaskGroup/Delete';
import GetTaskGroupApi from '../../../api/TaskGroup/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveIcon from '@mui/icons-material/RemoveCircleRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const DeleteTaskGroupModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **********************************************
  const [task, setTask] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteTaskGroup();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteTaskGroup = async () => {
    if (id) {
      //updated
      const deleted = await DeleteTaskGroupApi(token, id);
      if (deleted.status === 200) {
        toast.SuccessNotify(deleted?.data?.message);
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(deleted?.data);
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
    <form id="deleteTaskGroupForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف گروه وظایف"}
        subtitle="با تایید این فرم اطلاعات گروه وظایف از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف گروه وظایف"}
        formId={"deleteTaskGroupForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف گروه   <span className='text-danger'>{task?.name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteTaskGroupModal;
