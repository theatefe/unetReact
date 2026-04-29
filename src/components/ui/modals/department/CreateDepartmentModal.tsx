import React from 'react';
// API *************************************************
import DepartmentUpdateApi from '../../../api/Department/Update';
import DepartmentCreateApi from '../../../api/Department/Add';
import GetDepartmentApi from '../../../api/Department/GetOne';
import GetAllDepartmentApi from '../../../api/Department/GetAll';
import GetAllUsersApi from '../../../api/User/GetAll';
// TOAST ************************************************
import * as toast from '../../Toast';
// MUI **************************************************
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

const CreateDepartmentModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, adminList
  } = props;
  // HOOKS FORM **********************************************
  const [sending, setSending] = React.useState(false);
  const [parents, setParents] = React.useState([]);
  const [users, setUsers] = React.useState([]);
  const [departmentAdmin, setDepartmentAdmin] = React.useState(null);
  // FORMIK **************************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      parentId: "",
      adminId: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("عنوان گروه الزامی است")
        .min(3, "عنوان گروه باید حداقل ۳ کاراکتر باشد"),
      description: Yup.string(),
      parentId: Yup.string(),
      adminId: Yup.string()
        .required("مدیر دپارتمان را انتخاب کنید"),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // HANDLE CLOSE ********************************************
  const handleCancel = () => {
    setUsers([]);
    formik.resetForm();
    setOpenModal(false);
    setDepartmentAdmin(null);
  };
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "name": values.name,
      "description": values.description,
      "parentDepartmentId": values.parentId == 0 ? null : values.parentId,
      "adminUserId": values.adminId,
    }
    if (id) {
      //updated
      const updated = await DepartmentUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('اطلاعات دپارتمان با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data);
        handleCancel();
        setSending(false);
      }
    } else {
      // created
      const created = await DepartmentCreateApi(token, body);
      if (created.status === 201) {
        toast.SuccessNotify("ثبت دپارتمان با موفقیت انجام شد");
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
  // GET DEPARTMENT ******************************************
  const getDepartmentById = async () => {
    if (id) {
      try {
        const department = await GetDepartmentApi(token, id);
        if (department.status === 200) {
          formik.setValues({
            name: department.data.name,
            description: department.data.description,
            parentId: department.data.parentDepartmentId == null ? 0 : department.data.parentDepartmentId,
            adminId: department.data.adminUserId,
          });
          setDepartmentAdmin(department?.data?.adminUserId);
        } else {
          toast.ErrorNotify(department.data);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading department:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // GET USERS ***********************************************
  const getUsers = async () => {
    try {
      const users = await GetAllUsersApi(token);
      if (users.status === 200) {
        const userList = users.data
          .filter((item) => !adminList.includes(item.userId))
          .map((item) => ({
            label: item.name + ' ' + item.family,
            value: item.userId,
          }));
        if (id) {
          const admin = users.data.find(u => u.userId == departmentAdmin);
          userList.push({ label: admin?.name + ' ' + admin?.family, value: admin?.userId });
        }
        setUsers(userList);
      } else {
        toast.ErrorNotify(users.data);
        setOpenModal(false);
      }
    } catch (error) {
      console.error("Error loading users:", error);
      setOpenModal(false);
    }
  }
  // GET ALL DEPARTMENT *************************************
  const getAllDepartment = async () => {
    try {
      const list = await GetAllDepartmentApi(token);
      if (list.status === 200) {
        const parentsList = list.data.map((item) => ({
          label: item.name,
          value: item.departmentId,
        }))
        setParents([{ value: 0, label: "بدون دسته بندی" }, ...parentsList]);
      } else {
        toast.ErrorNotify(list.data);
        setOpenModal(false);
      }
    } catch (error) {
      console.error("Error loading parents:", error);
      setOpenModal(false);
    }
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    if (id) {
      getDepartmentById();
    }
    getAllDepartment();
    getUsers();
  }, [id]);

  React.useEffect(() => {
    if (departmentAdmin !== null) {
      getUsers();
    }
  }, [departmentAdmin]);
  // RETURN **************************************************
  return  (
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} justifyContent="center" alignItems="center">
        <Grid item xs={12} md={12} alignItems="center">
          <Typography variant="h6" gutterBottom>
            {id ? `ویرایش دپارتمان :  ${formik.values.name}` : ` ثبت دپارتمان جدید`}
          </Typography>
        </Grid>
        <hr />
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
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
                    label=" دسته بندی "
                    error={formik.touched.parentId && Boolean(formik.errors.parentId)}
                    helperText={formik.touched.parentId && typeof formik.errors.parentId === 'string' ? formik.errors.parentId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`عنوان *`}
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
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={users}
                size="small"
                value={users.find((option) => option.value === formik.values.adminId) || null}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("adminId", item ? item.value : "");
                }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    id="adminId"
                    name="adminId"
                    type="text"
                    {...params}
                    size="small"
                    label=" مدیر دپارتمان *"
                    error={formik.touched.adminId && Boolean(formik.errors.adminId)}
                    helperText={formik.touched.adminId && typeof formik.errors.adminId === 'string' ? formik.errors.adminId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={4} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={` توضیحات`}
                variant="outlined"
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.description && Boolean(formik.errors.description)}
                helperText={formik.touched.description && formik.errors.description}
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
export default CreateDepartmentModal;
