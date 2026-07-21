import React from 'react';
// API *************************************************
import WorkorderTypeCreateApi from '../../../api/WorkOrderType/Add';
import WorkorderTypeUpdateApi from '../../../api/WorkOrderType/Update';
import GetWorkorderTypeApi from '../../../api/WorkOrderType/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import PersonAddRoundedIcon from '@mui/icons-material/Category';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ***********************************************

const CreateWorkorderTypeModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list,
  } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("عنوان تایپ الزامی است")
        .min(2, "عنوان تایپ باید حداقل ۲ کاراکتر باشد"),
      description: Yup.string(),
    }),
    onSubmit: async (
      values,
      { setSubmitting, resetForm }
    ) => {
      try {
        setSubmitting(true);
        setSending(true);
        await submitForm(values);
        resetForm();
      } finally {
        setSubmitting(false);
        setSending(false);
      }
    },
  });
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "name": values.name,
      "description": values.description,
    }
    if (id) {
      //updated
      const updated = await WorkorderTypeUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('نوع درخواست کار با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data.error);
        setSending(false);
      }
    } else {
      // created
      const created = await WorkorderTypeCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("تایپ جدید با موفقیت ثبت شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data.error);
        setSending(false);
      }
    }
  };
  // GET Workorder Type ********************************************
  const getWorkorderType = async () => {
    if (id) {
      try {
        const workorder = await GetWorkorderTypeApi(token, id);
        if (workorder.status === 200) {
          formik.setValues({
            name: workorder.data.name || "",
            description: workorder.data.description || "",
          });
        } else {
          toast.ErrorNotify(workorder.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading workorder:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getWorkorderType();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createAssetCategoryForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش تایپ"
            : "ثبت تایپ جدید"
        }
        subtitle="اطلاعات تایپ را وارد نمایید."
        icon={<PersonAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createAssetCategoryForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={12} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`عنوان  *`}
              variant="outlined"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={12} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`توضیحات `}
              variant="outlined"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
              size="small"
            />
          </Grid>
        </Grid>
      </ModalLayout>
    </form >
  );
};
export default CreateWorkorderTypeModal;
