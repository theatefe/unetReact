import React from 'react';
// API *************************************************
import RoleUpdateApi from '../../../api/Role/Update';
import RoleCreateApi from '../../../api/Role/Add';
import GetRoleApi from '../../../api/Role/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import RoleAddRoundedIcon from '@mui/icons-material/AddRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateRoleModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("عنوان نقش الزامی است")
        .min(3, "عنوان نقش باید حداقل ۳ کاراکتر باشد"),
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
      name: values.name,
      description: values.description,
    }
    if (id) {
      //updated Role
      const values = { ...body, id }
      const updated = await RoleUpdateApi(token, id, values);
      if (updated.status === 200) {
        toast.SuccessNotify('نقش با موفقیت بروزرسانی شد');
        setOpenModal(false);
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(updated.data.error);
        setSending(false);
      }
    } else {
      // created Role
      const created = await RoleCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify('نقش جدید با موفقیت ثبت شد');
        setOpenModal(false);
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data.error);
        setSending(false);
      }
    }
  };
  // GET Role ***********************************************
  const getRole = async () => {
    if (id) {
      try {
        const role = await GetRoleApi(token, id);
        if (role.status === 200) {
          formik.setValues({
            name: role.data.name || "",
            description: role.data.description || "",
          });
        } else {
          toast.ErrorNotify(role.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading Role:", error);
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
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getRole();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createRoleForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش نقش"
            : "ثبت نقش جدید"
        }
        subtitle="اطلاعات نقش را وارد نمایید."
        icon={<RoleAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createRoleForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="عنوان *"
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

          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label="توضیحات"
              variant="outlined"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={(e) => {
                const trimmedValue = e.target.value.trim();
                formik.setFieldValue("description", trimmedValue);
                formik.handleBlur(e);
              }}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
              size="small"
            />
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default CreateRoleModal;
