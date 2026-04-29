import React from 'react';

// API *************************************************
import AddProblemCodeApi from '../../../api/ProblemCode/Add';
import UpdateProblemCodeApi from '../../../api/ProblemCode/Update';
import GetProblemCodeApi from '../../../api/ProblemCode/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import LoadingButton from '@mui/lab/LoadingButton';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
import SendIcon from '@mui/icons-material/Send';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// redux seters ************************************************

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
  height: 'auto',
  maxHeight: '90vh',
  overflowY: {
    xs: 'auto',
    sm: 'auto',
    md: 'visible',
  },
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 3,
  borderRadius: 2,
};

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
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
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
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} justifyContent="center" alignItems="center">
        <Grid item xs={12} md={12} alignItems="center">
          <Typography variant="h6" gutterBottom>
            {id ? `ویرایش کد خرابی ${formik.values.name}` : `ثبت کد خرابی جدید`}
          </Typography>
        </Grid>
        <hr />
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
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
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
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
    </Modal >
  );
};
export default CreateProblemCodeModal;
