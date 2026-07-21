import React from 'react';
// API *************************************************
import SiteCreateApi from '../../../api/Site/Add';
import SiteUpdateApi from '../../../api/Site/Update';
import GetSiteApi from '../../../api/Site/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import SiteAddRoundedIcon from '@mui/icons-material/LocationOn';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateSiteModal = (props) => {
  const { token, openModal, setOpenModal, list, id } = props;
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
        .required("نام سایت الزامی است")
        .min(3, "نام سایت باید حداقل ۳ کاراکتر باشد"),
      code: Yup.string()
        .required("کد اختصاصی سایت الزامی است")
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
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "name": values.name,
      "code": values.code,
    };
    if (id) {
      // updated
      const updated = await SiteUpdateApi(token,id, body);
      if (updated.status === 200) {
        toast.SuccessNotify("بروزرسانی سایت با موفقیت انجام شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(updated.data);
        handleCancel();
        setSending(false);
      }
    } else {
      // created
      const created = await SiteCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("ثبت سایت با موفقیت انجام شد");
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
  // GET SITE ***********************************************
  const getSite = async () => {
    if (id) {
      try {
        const site = await GetSiteApi(token, id);
        if (site.status === 200) {
          formik.setValues({
            name: site.data.name,
            code: site.data.code,
          });
        } else {
          toast.ErrorNotify(site.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading site:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getSite();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createSiteForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش سایت"
            : "ثبت سایت جدید"
        }
        subtitle="اطلاعات سایت را وارد نمایید."
        icon={<SiteAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createSiteForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`نام سایت *`}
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
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`کد اختصاصی  *`}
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
export default CreateSiteModal;
