import React from 'react';
// API *************************************************
import LocationUpdateApi from '../../../api/Location/Update';
import LocationCreateApi from '../../../api/Location/Add';
import GetLocationApi from '../../../api/Location/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import LoadingButton from '@mui/lab/LoadingButton';
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
import SendIcon from '@mui/icons-material/Send';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// redux seters **********************************************

// STYLE MODAL
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {
    xs: '90%',
    sm: '70%',
    md: 900,
  },
  maxHeight: '90vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 2,
  borderRadius: 2,
};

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
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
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
    getLocation();
    parentList();
  }, [id]);
  // RETURN **************************************************
  return (
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} justifyContent="center" alignItems="center">
        <Grid item xs={12} md={12} alignItems="center">
          <Typography variant="h6" gutterBottom>
            {id ? `ویرایش محل استقرار ${formik.values.name}` : ` ثبت محل استقرار جدید`}
          </Typography>
        </Grid>
        <hr />
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
            <Grid item xs={6} md={4} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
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
            <Grid item xs={12} md={4} sx={{ mx: 'auto' }}>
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
            <Grid item xs={12} md={4} sx={{ mx: 'auto' }}>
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
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Grid item xs={12} sx={{ mx: 'auto', p: 1 }}>
              <hr />
            </Grid>
          </Grid>
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Grid item xs={6}>
              <LoadingButton
                size="medium"
                color="success"
                type="submit"
                startIcon={<SendIcon />}
                loading={sending}
                loadingPosition="start"
                variant="contained"
                disabled={sending}
              >
                تایید
              </LoadingButton>
            </Grid>
            <Grid
              item
              xs={6}
              display="flex"
              justifyContent="flex-end"
              alignItems="flex-end"
            >
              <Button
                className="float-left"
                variant="contained"
                endIcon={<CancelIcon />}
                color="error"
                onClick={() => {
                  handleCancel();
                  setSending(false);
                }}
              >
                انصراف
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Modal>
  );
};
export default CreateLocationModal;
