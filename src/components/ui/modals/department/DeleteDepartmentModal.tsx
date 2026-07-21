import React from 'react';
// API *************************************************
import DeleteDepartmentApi from '../../../api/Department/Delete';
import GetDepartmentApi from '../../../api/Department/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon ***********************************************
import RemoveIcon from '@mui/icons-material/RemoveCircle';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters *******************************************

const DeleteDepartmentModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM ******************************************
  const [department, setDepartment] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteDepartment();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT ***********************************************
  const handleDeleteDepartment = async () => {
    if (id) {
      const deleted = await DeleteDepartmentApi(token, id);
      console.log(deleted);
      if (deleted.status === 200) {
        toast.SuccessNotify(deleted?.data?.message);
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(deleted?.data?.message);
        setSending(false);
        handleCancel();
      }
    }
  };
  // GET DEPARTMENT ****************************************
  const getDepartment = async () => {
    if (id) {
      try {
        const department = await GetDepartmentApi(token, id);
        if (department.status === 200) {
          setDepartment(department.data);
        } else {
          toast.ErrorNotify(department.data);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading department:", error);
        setOpenModal(false);
      }
    }
  }
  // HANDLE CLOSE ******************************************
  const handleCancel = () => {
    setOpenModal(false);
  };
  // USE EFFECT ********************************************
  React.useEffect(() => {
    getDepartment();
  }, [id]);
  // RETURN *************************************************
  return (
    <form id="deleteDepartmentForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف دپارتمان"}
        subtitle="با تایید این فرم اطلاعات دپارتمان از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف دپارتمان"}
        formId={"deleteDepartmentForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف دپارتمان  <span className='text-danger'>{department?.name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteDepartmentModal;
