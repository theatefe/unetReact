import React from 'react';
// API *************************************************
import UpdateStatusWorkOrderTaskApi from '../../../api/WorkOrderTask/UpdateStatus';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
// MUi Icon **************************************************
import DoNotDisturbOnRoundedIcon from '@mui/icons-material/DoNotDisturbOnRounded';
// Formik & yup **********************************************
import { useFormik } from 'formik';
// MODAL LAYOUT **********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
import { Typography } from '@mui/material';
// redux seters **********************************************

const RejectWorkOrderTaskModal = (props) => {
  const { token, task, openModal, setOpenModal } = props;
  // HOOKS FORM **********************************************
  const [sending, setSending] = React.useState(false);
  // FORMIK **************************************************
  const formik = useFormik({
    initialValues: {
    },
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // HANDLE CLOSE ********************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "taskStatusCode": "Skipped",
    }
    if (task.taskId) {
      const updated = await UpdateStatusWorkOrderTaskApi(token, task.taskId, body);
      if (updated.status === 204) {
        toast.SuccessNotify('عدم انجام وظیفه مورد نظر ثبت شد');
        handleCancel();
        setSending(false);
      } else {
        toast.ErrorNotify(updated.data);
        handleCancel();
        setSending(false);
      }
    };
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
  }, [task]);
  // RETURN **************************************************
  return (
    <form id="rejectWorkorderTask" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={`صرف‌نظر از انجام وظیفه`}
        subtitle="جهت صرف‌نظر از انجام وظیفه عملیات مناسب انجام دهید."
        icon={<DoNotDisturbOnRoundedIcon />}
        submitText={"ثبت و رد کردن وظیفه "}
        formId={"rejectWorkorderTask"}
        onClose={handleCancel}
      >
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography variant="subtitle1">
              آیا مطمئن هستید که می‌خواهید از انجام این وظیفه صرف نظر کنید؟
            </Typography>
          </Grid>
      </ModalLayout>
    </form>
  );
};
export default RejectWorkOrderTaskModal;
