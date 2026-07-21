import React from 'react';

// API *************************************************
import AddCauseCodeApi from '../../../api/CauseCode/Add';
import UpdateCauseCodeApi from '../../../api/CauseCode/Update';
import GetCauseCodeApi from '../../../api/CauseCode/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import CodeAddRoundedIcon from '@mui/icons-material/CodeRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateCauseCodeModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, problemCodeId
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
        .required("علت کد خرابی الزامی است"),
      code: Yup.string()
        .required("کد خرابی الزامی است")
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
  // GET CAUSE CODE ********************************************
  const getCauseCode = async () => {
    if (id) {
      try {
        const causeCode = await GetCauseCodeApi(token, id);
        if (causeCode.status === 200) {
          formik.setValues({
            name: causeCode.data.name || "",
            code: causeCode.data.code || "",
            description: causeCode.data.description || "",
          })
        } else {
          toast.ErrorNotify(causeCode.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading causeCode:", error);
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
      "problemCodeId": problemCodeId,
    };
    if (id) {
      const updated = await UpdateCauseCodeApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify(" کد خرابی با موفقیت بروزرسانی شد");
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
      const created = await AddCauseCodeApi(token, body);
      if (created.status === 201) {
        toast.SuccessNotify("ثبت کد خرابی با موفقیت انجام شد");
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
    getCauseCode();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createCausecodeForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش کد علت خرابی"
            : "ثبت کد علت خرابی جدید"
        }
        subtitle="اطلاعات کد علت خرابی را وارد نمایید."
        icon={<CodeAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createCausecodeForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={4} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`علت کد خرابی *`}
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
              label={`کد خرابی  *`}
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
          <Grid item xs={4} sm={12} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`توضیحات`}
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
    </form >
  );
};
export default CreateCauseCodeModal;
