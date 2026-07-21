import React from 'react';
// API *************************************************
import DeleteGroupApi from '../../../api/Group/Delete';
import GetGroupApi from '../../../api/Group/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveGroupIcon from '@mui/icons-material/GroupRemove';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const DeleteGroupModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [group, setGroup] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);
        await handleDeleteGroup();
        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteGroup = async () => {
    if (id) {
      const deleted = await DeleteGroupApi(token, id);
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
  // GET GROUP ********************************************
  const getGroup = async () => {
    if (id) {
      try {
        const group = await GetGroupApi(token, id);
        if (group.status === 200) {
          setGroup(group.data);
        } else {
          toast.ErrorNotify(group.data);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading group:", error);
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
    getGroup();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteGroupForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف گروه"}
        subtitle="با تایید این فرم اطلاعات گروه از سیستم حذف می شود."
        icon={<RemoveGroupIcon />}
        submitText={"حذف گروه"}
        formId={"deleteGroupForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف گروه  <span className='text-danger'>{group?.name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteGroupModal;
