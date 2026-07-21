import React from 'react';

// API *************************************************
import AddFailureClassApi from '../../../api/FailureClass/Add';
import UpdateFailureClassApi from '../../../api/FailureClass/Update';
import GetFailureClassApi from '../../../api/FailureClass/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import ClassAddRoundedIcon from '@mui/icons-material/ClassRounded';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// redux seters ************************************************

const CreateFailureClassModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("عنوان کلاس الزامی است"),
      code: Yup.string()
        .required("کد کلاس الزامی است")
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
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // GET FAILURE CLASS ***********************************
  const getFailureClass = async () => {
    if (id) {
      try {
        const classes = await GetFailureClassApi(token, id);
        if (classes.status === 200) {
          formik.setValues({
            name: classes.data.name || "",
            code: classes.data.code || "",
          })
        } else {
          toast.ErrorNotify(classes.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading classes:", error);
        setOpenModal(false);
      }
    }
  }
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "name": values.name,
      "code": values.code,
    };
    if (id) {
      const updated = await UpdateFailureClassApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify(" کلاس خرابی با موفقیت بروزرسانی شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(updated.data);
        handleCancel();
        setSending(false);
      }
    }
    else {
      // created
      const created = await AddFailureClassApi(token, body);
      if (created.status === 201) {
        toast.SuccessNotify("ثبت کلاس خرابی با موفقیت انجام شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data);
        handleCancel();
        setSending(false);
      }
    }
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getFailureClass();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createFailureClassForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش کلاس خرابی"
            : "ثبت کلاس خرابی جدید"
        }
        subtitle="اطلاعات کلاس خرابی را وارد نمایید."
        icon={<ClassAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createFailureClassForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={4} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`کلاس خرابی *`}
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
          <Grid item xs={4} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`کد کلاس  *`}
              variant="outlined"
              name="code"
              value={formik.values.code}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.code && Boolean(formik.errors.code)}
              helperText={formik.touched.code && formik.errors.code}
              size="small"
            />
          </Grid>
        </Grid>
      </ModalLayout>
    </form >
  );
};
export default CreateFailureClassModal;
