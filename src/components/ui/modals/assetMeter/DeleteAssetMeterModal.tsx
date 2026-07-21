import React from 'react';

// API *************************************************
import DeleteAssetMeterApi from '../../../api/AssetMeter/Delete';
import GetAssetMeterApi from '../../../api/AssetMeter/GetOne';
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
// redux seters ************************************************

const DeleteAssetMeterModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, assetId
  } = props;
  // HOOKS FORM **************************************************
  const [assetMeter, setAssetMeter] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK **************************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteAssetMeter();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteAssetMeter = async () => {
    if (id) {
      //updated
      const deleted = await DeleteAssetMeterApi(token, assetId, id);
      if (deleted.status === 204) {
        toast.SuccessNotify('شاخص موردنظر با موفقیت حذف شد');
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(deleted.data.error);
        setSending(false);
      }
    }
  };
  // GET Asset Meter ********************************************
  const getAssetMeter = async () => {
    if (id) {
      try {
        const meter = await GetAssetMeterApi(token, assetId, id);
        if (meter.status === 200) {
          setAssetMeter(meter.data);
        } else {
          toast.ErrorNotify(meter.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading meter:", error);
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
    getAssetMeter();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteAssetMeterForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف شاخص دارایی"}
        subtitle="با تایید این فرم اطلاعات شاخص دارایی از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف شاخص"}
        formId={"deleteAssetMeterForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف شاخص با عنوان <span className='text-danger'>{assetMeter?.meterTypeName}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteAssetMeterModal;
