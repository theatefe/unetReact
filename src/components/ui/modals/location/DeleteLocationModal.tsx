import React from 'react';
// API *************************************************
import DeleteLocationApi from '../../../api/Location/Delete';
import GetLocationApi from '../../../api/Location/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// MUi Icon **************************************************
import RemoveLocationIcon from '@mui/icons-material/LocationOff';
// Formik & yup ************************************************
import { useFormik } from 'formik';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';

const DeleteLocationModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [location, setLocation] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteLocation();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteLocation = async () => {
    if (id) {
      //updated
      const deleted = await DeleteLocationApi(token, id);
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
  // GET LOCATION ********************************************
  const getLocation = async () => {
    if (id) {
      try {
        const location = await GetLocationApi(token, id);
        if (location.status === 200) {
          setLocation(location.data);
        } else {
          toast.ErrorNotify(location.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading location:", error);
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
    getLocation();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteLocationForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف لوکیشن"}
        subtitle="با تایید این فرم اطلاعات لوکیشن از سیستم حذف می شود."
        icon={<RemoveLocationIcon />}
        submitText={"حذف لوکیشن"}
        formId={"deleteLocationForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف محل استقرار با عنوان <span className='text-danger'>{location?.name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteLocationModal;
