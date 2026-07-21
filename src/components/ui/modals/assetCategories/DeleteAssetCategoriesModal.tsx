import React from 'react';
// API *************************************************
import DeleteAssetCategoriesApi from '../../../api/AssetCategoriy/Delete';
import GetAssetCategoriesApi from '../../../api/AssetCategoriy/GetOne';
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

const DeleteAssetCategoriesModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **********************************************
  const [assetCategory, setAssetCategory] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK **************************************************
  const formik = useFormik({
    initialValues: {},
    onSubmit: async (_, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        setSending(true);

        await handleDeleteAssetCategory();

        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const handleDeleteAssetCategory = async () => {
    if (id) {
      //updated
      const deleted = await DeleteAssetCategoriesApi(token, id);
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
  // GET Asset Category **************************************
  const getAssetCategory = async () => {
    if (id) {
      try {
        const assetCat = await GetAssetCategoriesApi(token, id);
        if (assetCat.status === 200) {
          setAssetCategory(assetCat.data);
        } else {
          toast.ErrorNotify(assetCat.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading assetCat:", error);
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
    getAssetCategory();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="deleteCategoryForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"حذف دسته بندی"}
        subtitle="با تایید این فرم اطلاعات دسته بندی از سیستم حذف می شود."
        icon={<RemoveIcon />}
        submitText={"حذف دسته بندی"}
        formId={"deleteCategoryForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <Typography>
              آیا برای حذف دسته بندی با عنوان <span className='text-danger'>{assetCategory?.name}</span> اطمینان دارید؟
            </Typography>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default DeleteAssetCategoriesModal;
