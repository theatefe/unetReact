import React from 'react';
// API *************************************************
import DeleteWorkOrderApi from '../../../api/WorkOrder/Delete';
import GetWorkOrderApi from '../../../api/WorkOrder/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MUi Icon **************************************************
import RemoveUserIcon from '@mui/icons-material/RemoveCircle';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************


const DeleteWorkOrderModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **********************************************
  const [workOrder, setWorkOrder] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteWorkOrder();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteWorkOrder = async () => {
    if (id) {
      //updated
      const deleted = await DeleteWorkOrderApi(token, id);
      if (deleted.status === 200) {
        toast.SuccessNotify(deleted?.data?.message);
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(deleted.data);
        setSending(false);
      }
    }
  };
  // GET WorkOrder ************************************************
  const getWorkOrder = async () => {
    if (id) {
      try {
        const workOrder = await GetWorkOrderApi(token, id);
        if (workOrder.status === 200) {
          setWorkOrder(workOrder.data);
        } else {
          toast.ErrorNotify(workOrder.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading workOrder:", error);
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
    getWorkOrder();
  }, [id]);
  // RETURN ************************************************
  return (
    <form id="deleteWorkorderForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف دستورکار"}
        subtitle="با تایید این فرم دستورکار از سیستم حذف می شود."
        icon={<RemoveUserIcon />}
        submitText={"حذف دستورکار"}
        formId={"deleteWorkorderForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف دستورکار با عنوان  <span className='text-danger'>{workOrder?.title}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteWorkOrderModal;
