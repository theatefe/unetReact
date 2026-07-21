import React from 'react';

// API *************************************************
import AddProblemCodeApi from '../../../api/ProblemCode/Add';
import UpdateProblemCodeApi from '../../../api/ProblemCode/Update';
import GetProblemCodeApi from '../../../api/ProblemCode/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import ErrorIcon from '@mui/icons-material/ErrorRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateProblemCodeModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, classId
  } = props;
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
        .required(" خرابی الزامی است"),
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
  // GET PROBLEM CODE ********************************************
  const getProblemCode = async () => {
    if (id) {
      try {
        const problemCode = await GetProblemCodeApi(token, id);
        if (problemCode.status === 200) {
          formik.setValues({
            name: problemCode.data.name || "",
            code: problemCode.data.code || "",
          })
        } else {
          toast.ErrorNotify(problemCode.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading problemCode:", error);
        setOpenModal(false);
      }
    }
  }
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "failureClassId": classId,
      "name": values.name,
      "code": values.code,
    };
    if (id) {
      const updated = await UpdateProblemCodeApi(token, id, body);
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
      const created = await AddProblemCodeApi(token, body);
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
    getProblemCode();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createProblemCodeForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش کد خرابی"
            : "ثبت کد خرابی جدید"
        }
        subtitle="اطلاعات کد خرابی را وارد نمایید."
        icon={<ErrorIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createProblemCodeForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={4} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`خرابی *`}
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
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default CreateProblemCodeModal;
