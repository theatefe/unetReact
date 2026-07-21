import React from 'react';
// API *************************************************
import UserGetInfoApi from '../../../api/User/GetOne';
import UsersCreateApi from '../../../api/User/Add';
import UserUpdateApi from '../../../api/User/Update';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { IconButton, InputAdornment } from '@mui/material';
// MUi Icon **************************************************
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Visibility from '@mui/icons-material/Visibility';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateUserModal = (props) => {
  const { token, openModal, id, setOpenModal, list } = props;
  // HOOKS FORM *******************************************
  const [sending, setSending] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  // FORMIK ***********************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      lastName: "",
      userName: "",
      password: "",
      confirmPassword: "",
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
      confirmPassword: Yup.string()
        .required("تکرار رمز عبور الزامی است")
        .oneOf([Yup.ref("password")], "رمز عبور و تکرار آن باید یکسان باشند"),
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
    setOpenModal(false);
    formik.resetForm();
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
        list()
      } else {
        toast.ErrorNotify(updated.data);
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
        list();
        handleCancel();
      } else {
        toast.ErrorNotify(created.data);
        handleCancel();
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
            confirmPassword: '@Aadmin123456',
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
    <form id="createUserForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش کاربر"
            : "ثبت کاربر جدید"
        }
        subtitle="اطلاعات کاربر را وارد نمایید."
        icon={<PersonAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createUserForm"}
        onClose={handleCancel}
      >

        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="نام *"
              variant="outlined"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={(e) => {
                const trimmedValue = e.target.value.trim();
                formik.setFieldValue("name", trimmedValue);
                formik.handleBlur(e);
              }}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              size="small"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="نام خانوادگی *"
              variant="outlined"
              name="lastName"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={(e) => {
                const trimmedValue = e.target.value.trim();
                formik.setFieldValue("lastName", trimmedValue);
                formik.handleBlur(e);
              }}
              error={formik.touched.lastName && Boolean(formik.errors.lastName)}
              helperText={formik.touched.lastName && formik.errors.lastName}
              size="small"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="شماره پرسنلی *"
              variant="outlined"
              name="userName"
              type="number"
              value={formik.values.userName}
              onChange={(e) => {
                const val = e.currentTarget.value.replace(/[^0-9]/g, "");
                formik.setFieldValue("userName", val);
              }}
              onBlur={formik.handleBlur}
              error={formik.touched.userName && Boolean(formik.errors.userName)}
              helperText={formik.touched.userName && formik.errors.userName}
              size="small"
              onKeyDown={(e) =>
                ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()
              }
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="شماره موبایل"
              variant="outlined"
              name="mobile"
              type="number"
              value={formik.values.mobile}
              onChange={(e) => {
                const val = e.currentTarget.value.replace(/[^0-9]/g, "");
                formik.setFieldValue("mobile", val);
              }}
              onBlur={formik.handleBlur}
              error={formik.touched.mobile && Boolean(formik.errors.mobile)}
              helperText={formik.touched.mobile && formik.errors.mobile}
              size="small"
              onKeyDown={(e) =>
                ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()
              }
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="رمز عبور *"
              variant="outlined"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              size="small"
              disabled={!!id}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleClickShowPassword}>
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="تکرار رمز عبور *"
              variant="outlined"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.confirmPassword &&
                Boolean(formik.errors.confirmPassword)
              }
              helperText={
                formik.touched.confirmPassword &&
                formik.errors.confirmPassword
              }
              size="small"
              disabled={!!id}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleClickShowPassword}>
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12} sm={12}>
            <TextField
              fullWidth
              label="ایمیل"
              variant="outlined"
              name="email"
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={(e) => {
                const trimmedValue = e.target.value.trim();
                formik.setFieldValue("email", trimmedValue);
                formik.handleBlur(e);
              }}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              size="small"
            />
          </Grid>
        </Grid>

      </ModalLayout>
    </form>
  );
};
export default CreateUserModal;
