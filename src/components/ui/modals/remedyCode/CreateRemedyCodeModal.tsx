import React from 'react';
// API *************************************************
import AddRemedyCodeApi from '../../../api/RemedyCode/Add';
import UpdateRemedyCodeApi from '../../../api/RemedyCode/Update';
import GetRemedyCodeApi from '../../../api/RemedyCode/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateRemedyCodeModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, causeCodeId
  } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
      description: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("شرح کد اصلاحی الزامی است"),
      code: Yup.string()
        .required("کد اصلاحی الزامی است")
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
  // GET REMEDY CODE ********************************************
  const getRemedyCode = async () => {
    if (id) {
      try {
        const remedy = await GetRemedyCodeApi(token, id);
        if (remedy.status === 200) {
          formik.setValues({
            name: remedy.data.name || "",
            code: remedy.data.code || "",
            description: remedy.data.description || "",
          })
        } else {
          toast.ErrorNotify(remedy.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading remedy:", error);
        setOpenModal(false);
      }
    }
  }
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "name": values.name,
      "code": values.code,
      "description": values.description,
      "causeCodeId": causeCodeId,
    };
    if (id) {
      const updated = await UpdateRemedyCodeApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify(" کد اصلاحی با موفقیت بروزرسانی شد");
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
      const created = await AddRemedyCodeApi(token, body);
      if (created.status === 201) {
        toast.SuccessNotify("ثبت کد اصلاحی با موفقیت انجام شد");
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
    getRemedyCode();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createRemedyCodeForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش کد‌اصلاحی"
            : "ثبت کد‌اصلاحی جدید"
        }
        subtitle="اطلاعات کد‌اصلاحی را وارد نمایید."
        icon={<CodeRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createRemedyCodeForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`شرح اقدام اصلاحی *`}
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
          <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`کد اقدام اصلاحی  *`}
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
          <Grid item xs={4} md={12} sx={{ mx: 'auto' }}>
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
              multiline={true}
              rows={2}
            />
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default CreateRemedyCodeModal;
