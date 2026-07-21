import React from 'react';
// API *************************************************
import LocationUpdateApi from '../../../api/Location/Update';
import LocationCreateApi from '../../../api/Location/Add';
import GetLocationApi from '../../../api/Location/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
// MUi Icon **************************************************
import LocationAddIcon from '@mui/icons-material/AddLocation';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const CreateLocationModal = (props) => {
  const {
    token, siteId, id, openModal, setOpenModal, list, locationList
  } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [parents, setParents] = React.useState([]);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
      parentId: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("عنوان محل استقرار الزامی است")
        .min(3, "عنوان محل استقرار باید حداقل ۳ کاراکتر باشد"),
      code: Yup.string()
        .required("کد اختصاصی الزامی است"),
      parentId: Yup.mixed()
        .required("انتخاب والد الزامی است"),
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
      "siteId": siteId,
      "parentLocationId": values.parentId == 0 ? null : values.parentId,
      "name": values.name,
      "code": values.code,
    }
    if (id) {
      //updated
      const updated = await LocationUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('لوکیشن با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data.error);
        setSending(false);
      }
    } else {
      // created
      const created = await LocationCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("لوکیشن جدید با موفقیت ثبت شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data.error);
        setSending(false);
      }
    }
  };
  // GET LOCATION ********************************************
  const getLocation = async () => {
    if (id) {
      try {
        const location = await GetLocationApi(token, id);
        if (location.status === 200) {
          formik.setValues({
            name: location.data.name || "",
            code: location.data.code || "",
            parentId: location.data.parentLocationId === null ? 0 : location.data.parentLocationId,
          });
        } else {
          toast.ErrorNotify(location.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading location:", error);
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
  // GET PARENT LIST ****************************************
  const parentList = async () => {
    const parents = locationList && locationList.filter((item) => (item.parentLocationId == null));
    const result = parents && parents.map((item) => ({
      value: item.locationId, label: item.name,
    }));
    setParents([{ value: 0, label: "بدون والد" }, ...result]);
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    if (id) {
      getLocation();
    }
    parentList();
  }, [id, locationList]);
  // RETURN **************************************************
  return (
    <form id="createLocationForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش لوکیشن"
            : "ثبت لوکیشن جدید"
        }
        subtitle="اطلاعات لوکیشن را وارد نمایید."
        icon={<LocationAddIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createLocationForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={6} sm={12} sx={{ mx: 'auto' }}>
            <Autocomplete
              disablePortal={false}
              fullWidth
              options={parents}
              size="small"
              value={parents.find((option) => option.value === formik.values.parentId) || null}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              onChange={(event, item) => {
                formik.setFieldValue("parentId", item ? item.value : "");
              }}
              renderInput={(params) => (
                <TextField
                  fullWidth
                  id="parentId"
                  name="parentId"
                  type="text"
                  {...params}
                  size="small"
                  label="انتخاب والد *"
                  error={formik.touched.parentId && Boolean(formik.errors.parentId)}
                  helperText={formik.touched.parentId && typeof formik.errors.parentId === 'string' ? formik.errors.parentId : undefined}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`کد اختصاصی *`}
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
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`نام محل استقرار *`}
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
        </Grid>
      </ModalLayout>
    </form >
  );
};
export default CreateLocationModal;
