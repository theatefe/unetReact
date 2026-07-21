import React from 'react';

// API *************************************************
import DeleteRemedyCodeApi from '../../../api/RemedyCode/Delete';
import GetRemedyCodeApi from '../../../api/RemedyCode/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveIcon from '@mui/icons-material/Remove';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const DeleteRemedyCodeModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [causeCode, setCauseCode] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);
        await handleDeleteCauseCode();
        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteCauseCode = async () => {
    if (id) {
      //deleted
      const deleted = await DeleteRemedyCodeApi(token, id);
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
  // GET REMEDY CODE ********************************************
  const getRemedyCode = async () => {
    if (id) {
      try {
        const code = await GetRemedyCodeApi(token, id);
        if (code.status === 200) {
          setCauseCode(code.data);
        } else {
          toast.ErrorNotify(code.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading code:", error);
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
    getRemedyCode();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteRemedyCodeForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف کد اقدام اصلاحی"}
        subtitle="با تایید این فرم اطلاعات کد اقدام اصلاحی از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف "}
        formId={"deleteRemedyCodeForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف کد اصلاحی <span className='text-danger'>{causeCode?.name + ' - ' + causeCode?.code}</span>  اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteRemedyCodeModal;
