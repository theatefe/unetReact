import React from 'react';
// API *************************************************
import DeleteAssetApi from '../../../api/Asset/Delete';
import GetAssetApi from '../../../api/Asset/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import LoadingButton from '@mui/lab/LoadingButton';
import DeleteIcon from '@mui/icons-material/Delete';
// MUi Icon **************************************************
import RemoveIcon from '@mui/icons-material/RemoveCircle';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const DeleteAssetModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **********************************************
  const [asset, setAsset] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteAsset();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteAsset = async () => {
    if (id) {
      //updated
      const deleted = await DeleteAssetApi(token, id);
      if (deleted.status === 200) {
        toast.SuccessNotify('تجهیز مورد نظر با موفقیت حذف شد');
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
  // GET Asset ************************************************
  const getAsset = async () => {
    if (id) {
      try {
        const asset = await GetAssetApi(token, id);
        if (asset.status === 200) {
          setAsset(asset.data);
        } else {
          toast.ErrorNotify(asset.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading asset:", error);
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
    getAsset();
  }, [id]);
  // RETURN ************************************************
  return (
    <form id="deleteAssetForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف تجهیز"}
        subtitle="با تایید این فرم اطلاعات تجهیز از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف تجهیز"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف تجهیز با نام <span className='text-danger'>{asset?.name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteAssetModal;
