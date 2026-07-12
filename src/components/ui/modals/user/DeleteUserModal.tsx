import React from 'react';
// API *************************************************
import DeleteUserApi from '../../../api/User/Delete';
import GetUserApi from '../../../api/User/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveUserIcon from '@mui/icons-material/PersonOff';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const DeleteUserModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [user, setUser] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteUser();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteUser = async () => {
    if (id) {
      //updated
      const deleted = await DeleteUserApi(token, id);
      if (deleted.status === 200) {
        toast.SuccessNotify('کاربر با موفقیت از سیستم حذف شد');
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(deleted.data.error);
        setSending(false);
      }
    }
  };
  // GET USER ********************************************
  const getUser = async () => {
    if (id) {
      try {
        const user = await GetUserApi(token, id);
        if (user.status === 200) {
          setUser(user.data);
        } else {
          toast.ErrorNotify(user.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading user:", error);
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
    getUser();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="submitForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف کاربر"}
        subtitle="با تایید این فرم اطلاعات کاربر از سیستم حذف می شود."
        icon={<RemoveUserIcon />}
        submitText={"حذف کاربر"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف کاربر <span className='text-danger'>{user?.name + ' ' + user?.family}</span> با شماره پرسنلی <span className='text-danger'>{user?.username} </span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteUserModal;
