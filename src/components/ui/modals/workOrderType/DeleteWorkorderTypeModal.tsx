import React from 'react';
// API *************************************************
import DeleteWorkorderTypeApi from '../../../api/WorkOrderType/Delete';
import GetWorkorderTypeApi from '../../../api/WorkOrderType/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveIcon from '@mui/icons-material/RemoveCircle';
// Formik & yup **********************************************
import { useFormik } from 'formik';
// MODAL LAYOUT **********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const DeleteWorkOrderTypeModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **********************************************
  const [type, setType] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK **************************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);
        await handleDeleteType();
        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteType = async () => {
    if (id) {
      //delete
      const deleted = await DeleteWorkorderTypeApi(token, id);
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
  // GET WorkOrder Type **************************************
  const getWorkorderType = async () => {
    if (id) {
      try {
        const type = await GetWorkorderTypeApi(token, id);
        if (type.status === 200) {
          setType(type.data);
        } else {
          toast.ErrorNotify(type.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading type:", error);
        setOpenModal(false);
      }
    }
  }
  // HANDLE CLOSE ********************************************
  const handleCancel = () => {
    setOpenModal(false);
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getWorkorderType();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteWorkorderType" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف تایپ"}
        subtitle="با تایید این فرم اطلاعات نوع درخواست کار از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف تایپ"}
        formId={"deleteWorkorderType"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف نوع درخواست‌کار با عنوان <span className='text-danger'>{type?.name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteWorkOrderTypeModal;
