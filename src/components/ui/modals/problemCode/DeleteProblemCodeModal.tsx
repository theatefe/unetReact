import React from 'react';
// API *************************************************
import DeleteProblemCodeApi from '../../../api/ProblemCode/Delete';
import GetProblemCodeApi from '../../../api/ProblemCode/GetOne';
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

const DeleteProblemCodeModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [problemCode, setProblemCode] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);
        await handleDeleteProblemCode();
        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteProblemCode = async () => {
    if (id) {
      //deleted
      const deleted = await DeleteProblemCodeApi(token, id);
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
  // GET PROBLEM CODE *******************************************
  const getProblemCode = async () => {
    if (id) {
      try {
        const code = await GetProblemCodeApi(token, id);
        if (code.status === 200) {
          setProblemCode(code.data);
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
    getProblemCode();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteProblemCodeForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف کد خرابی"}
        subtitle="با تایید این فرم اطلاعات کد خرابی از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف کد خرابی"}
        formId={"deleteProblemCodeForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف کد خرابی <span className='text-danger'>{problemCode?.name + ' - ' + problemCode?.code}</span>  اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteProblemCodeModal;
