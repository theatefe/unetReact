import React from 'react';
// API *************************************************
import DeleteRoleApi from '../../../api/Role/Delete';
import GetRoleApi from '../../../api/Role/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveRoleIcon from '@mui/icons-material/RemoveCircle';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const DeleteRoleModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [role, setRole] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteRole();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteRole = async () => {
    if (id) {
      //updated
      const deleted = await DeleteRoleApi(token, id);
      if (deleted.status === 200) {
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
  // GET ROLE ********************************************
  const getRole = async () => {
    if (id) {
      try {
        const role = await GetRoleApi(token, id);
        if (role.status === 200) {
          setRole(role.data);
        } else {
          toast.ErrorNotify(role.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading role:", error);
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
    getRole();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteRoleForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف نقش"}
        subtitle="با تایید این فرم اطلاعات نقش از سیستم حذف می شود."
        icon={<RemoveRoleIcon />}
        submitText={"حذف نقش"}
        formId={'deleteRoleForm'}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف نقش <span className='text-danger'>{role?.name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteRoleModal;
