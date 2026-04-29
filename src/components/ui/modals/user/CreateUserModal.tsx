import React from 'react';
// API *************************************************
import UserGetInfoApi from '../../../api/User/GetOne';
import UsersCreateApi from '../../../api/User/Add';
import UserUpdateApi from '../../../api/User/Update';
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
import { IconButton, InputAdornment } from '@mui/material';
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
import SendIcon from '@mui/icons-material/Send';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Visibility from '@mui/icons-material/Visibility';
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
    md: 710,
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

const CreateUserModal = (props) => {
  const { token, openModal, id, setOpenModal, list } = props;
  // HOOKS FORM *******************************************
  const [sending, setSending] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      lastName: "",
      userName: "",
      password: "",
      email: "",
      mobile: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("نام کاربر الزامی است")
        .min(3, "نام کاربر باید حداقل ۳ کاراکتر باشد"),
      lastName: Yup.string()
        .required("نام خانوادگی کاربر الزامی است")
        .min(3, "نام خانوادگی کاربر باید حداقل ۳ کاراکتر باشد"),
      userName: Yup.string()
        .required("شماره پرسنلی کاربر الزامی است")
        .min(3, "شماره پرسنلی کاربر به درستی وارد نشده است"),
      password: Yup.string()
        .required("رمزعبور کاربر الزامی است")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#()\-_=+{}[\]|:;'",.<>/?]).{8,}$/,
          "رمز عبور باید شامل حداقل یک حرف بزرگ، یک حرف کوچک، یک کاراکتر ویژه و عدد باشد"
        ),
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
  // SUBMIT ************************************************
  const submitForm = async (values) => {
    if (id) {
      const body = {
        "username": values.userName,
        "name": values.name,
        "family": values.lastName,
        "email": values.email,
        "mobile": values.mobile,
      };
      // Updated
      const updated = await UserUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('اطلاعات کاربر با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data.error);
        setSending(false);
      }
    } else {
      const body = {
        "username": values.userName,
        "password": values.password,
        "name": values.name,
        "family": values.lastName,
        "email": values.email,
        "mobile": values.mobile,
        "targetTenantId": null,
      };
      // created
      const created = await UsersCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("ثبت نام کاربر با موفقیت انجام شد");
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
  // GET USER ********************************************
  const getUser = async () => {
    if (id) {
      try {
        const user = await UserGetInfoApi(token, id);
        if (user.status === 200) {
          formik.setValues({
            name: user.data?.name || '',
            lastName: user.data?.family || '',
            userName: user.data.username,
            password: '@Aadmin123456',
            email: user.data.email,
            mobile: user.data.mobile,
          });
        } else {
          toast.ErrorNotify(user.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading user:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getUser();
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
            {id ? `ویرایش اطلاعات کاربر ${formik.values?.name + ' ' + formik.values?.lastName}` : `ثبت نام کاربر جدید`}
          </Typography>
        </Grid>
        <hr />
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`نام  *`}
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
                label={`نام خانوادگی  *`}
                variant="outlined"
                name="lastName"
                value={formik.values.lastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.lastName && Boolean(formik.errors.lastName)}
                helperText={formik.touched.lastName && formik.errors.lastName}
                size="small"
              />
            </Grid>
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`شماره پرسنلی *`}
                variant="outlined"
                name="userName"
                value={formik.values.userName}
                onChange={(e) => {
                  const val = e.currentTarget.value;
                  formik.setFieldValue('userName', val);
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.userName && Boolean(formik.errors.userName)}
                helperText={formik.touched.userName && formik.errors.userName}
                size="small"
              />
            </Grid>
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`رمز عبور *`}
                variant="outlined"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
                InputProps={{ // <-- This is where the toggle button is added.
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                      >
                        {showPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                size="small"
                disabled={id ? true : false}
              />
            </Grid>
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`شماره موبایل `}
                variant="outlined"
                name="mobile"
                value={formik.values.mobile}
                onChange={(e) => {
                  const val = e.currentTarget.value;
                  formik.setFieldValue('mobile', val);
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                helperText={formik.touched.mobile && formik.errors.mobile}
                size="small"
              />
            </Grid>
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={` ایمیل `}
                variant="outlined"
                name="email"
                value={formik.values.email}
                onChange={(e) => {
                  const val = e.currentTarget.value;
                  // just numbers and length 11
                  formik.setFieldValue('email', val);
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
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
export default CreateUserModal;
