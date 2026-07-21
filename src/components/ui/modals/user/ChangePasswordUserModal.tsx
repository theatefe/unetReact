import React from 'react';
// API **************************************************
import GetUserApi from '../../../api/User/GetOne';
import SetNewPasswordApi from '../../../api/SetNewPassword';
// TOAST *******************************************************
import * as toast from '../../Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { IconButton, InputAdornment } from '@mui/material';
// MUi Icon **************************************************
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Visibility from '@mui/icons-material/Visibility';
import PasswordRoundedIcon from '@mui/icons-material/PasswordOutlined';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const ChangePasswordUserModal = (props) => {
  const { token, id, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [userInfo, setUserInfo] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const handleClickShowCurrentPassword = () => setShowCurrentPassword((show) => !show);
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const handleClickShowNewPassword = () => setShowNewPassword((show) => !show);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword((show) => !show);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      password: Yup.string()
        .required(" رمز عبور جدید الزامی است")
        .min(6, " رمز عبور باید حداقل ۶ کاراکتر باشد"),
      confirmPassword: Yup.string()
        .required(" تکرار رمز عبور الزامی است")
        .oneOf([Yup.ref('password'), null], 'رمز عبور و تکرار آن باید یکسان باشند')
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
    //updated UnitUser
    const body = {
      "newPassword": values.password,
    }
    const updated = await SetNewPasswordApi(token, id, body);
    if (updated.status === 200) {
      toast.SuccessNotify(updated?.data?.message);
      setOpenModal(false);
      setSending(false);
    } else {
      toast.ErrorNotify(updated.data);
      setSending(false);
    }
    formik.resetForm();
  };

  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // GET User ********************************************
  const getUser = async () => {
    if (id) {
      try {
        const user = await GetUserApi(token, id);
        if (user.status === 200) {
          setUserInfo(user.data);
        } else {
          toast.ErrorNotify(user.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading User::", error);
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
    <form id="changeUserPasswordForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"تغییر رمزعبور کاربر"}
        subtitle="اطلاعات مرتبط با تغییر رمزعبور کاربر را وارد نمایید."
        icon={<PasswordRoundedIcon />}
        submitText={"ویرایش رمز عبور"}
        formId={"changeUserPasswordForm"}
        onClose={handleCancel}
      >

        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>

          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label="رمز عبور جدید"
              variant="outlined"
              name="password"
              type={showNewPassword ? 'text' : 'password'}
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
                      onClick={handleClickShowNewPassword}
                      onMouseDown={handleMouseDownPassword}
                    >
                      {showNewPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>

            <TextField
              fullWidth
              label="تکرار رمز عبور جدید"
              variant="outlined"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
              helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}

              InputProps={{ // <-- This is where the toggle button is added.
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowConfirmPassword}
                      onMouseDown={handleMouseDownPassword}
                    >
                      {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
              size="small"
            />
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default ChangePasswordUserModal;
