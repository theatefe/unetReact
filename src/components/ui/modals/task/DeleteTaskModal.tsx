import React from 'react';
// API *************************************************
import DeleteTaskApi from '../../../api/TaskTemplate/Delete';
import GetTaskApi from '../../../api/TaskTemplate/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveIcon from '@mui/icons-material/RemoveCircle';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const DeleteTaskModal = (props) => {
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

        await handleDeleteTask();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteTask = async () => {
    if (id) {
      //updated
      const deleted = await DeleteTaskApi(token, id);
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
  // GET Task ************************************************
  const getTask = async () => {
    if (id) {
      try {
        const task = await GetTaskApi(token, id);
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
    getTask();
  }, [id]);
  // RETURN ************************************************
  return (
    <form id="deleteTaskForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف الگوی وظیفه"}
        subtitle="با تایید این فرم اطلاعات الگوی وظیفه از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف الگوی وظیفه"}
        formId={"deleteTaskForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف الگوی وظبفه  <span className='text-danger'>{task?.description}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteTaskModal;
