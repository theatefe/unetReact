import React from 'react';
// API *************************************************
import DeleteFailureClassApi from '../../../api/FailureClass/Delete';
import GetFailureClassApi from '../../../api/FailureClass/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveIcon from '@mui/icons-material/Remove';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// redux seters ************************************************


const DeleteFailureClassModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [failureClass, setFailureClass] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);
        await handleDeleteFailureClass();
        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteFailureClass = async () => {
    if (id) {
      //deleted
      const deleted = await DeleteFailureClassApi(token, id);
      console.log(deleted);
      if (deleted.status === 204) {
        toast.SuccessNotify(deleted?.data?.message);
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(deleted.data);
        handleCancel();
        setSending(false);
        list();
      }
    }
  };
  // GET FAILURE CLASS ********************************************
  const getFailureClass = async () => {
    if (id) {
      try {
        const failureClass = await GetFailureClassApi(token, id);
        if (failureClass.status === 200) {
          setFailureClass(failureClass.data);
        } else {
          toast.ErrorNotify(failureClass.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading failureClass:", error);
        setOpenModal(false);
      }
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getFailureClass();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteFailureClassForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف کلاس خرابی"}
        subtitle="با تایید این فرم اطلاعات کلاس خرابی از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف کلاس خرابی"}
        formId={"deleteFailureClassForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف کلاس خرابی <span className='text-danger'>{failureClass?.name + ' - ' + failureClass?.code}</span>  اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteFailureClassModal;
