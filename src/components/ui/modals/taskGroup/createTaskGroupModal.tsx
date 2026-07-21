import React from 'react';
// API *************************************************
import UpdateTaskGroupApi from '../../../api/TaskGroup/Update';
import CreateTaskGroupApi from '../../../api/TaskGroup/Add';
import GetTaskGroupApi from '../../../api/TaskGroup/GetOne';
// TOAST ************************************************
import * as toast from '../../Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import PersonAddRoundedIcon from '@mui/icons-material/AddRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateTaskGroupModal = (props) => {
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
        .required("عنوان گروه الزامی است"),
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
  // HANDLE CLOSE *************************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // SUBMIT *******************************************************
  const submitForm = async (values) => {
    const body = {
      "name": values.name,
      "description": values.description,
    }
    if (id) {
      //updated
      const updated = await UpdateTaskGroupApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('گروه با موفقیت بروزرسانی شد');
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
      const created = await CreateTaskGroupApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("گروه با موفقیت انجام شد");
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
  // GET Group ****************************************************
  const getGroupById = async () => {
    if (id) {
      try {
        const group = await GetTaskGroupApi(token, id);
        if (group.status === 200) {
          formik.setValues({
            name: group.data.name,
            description: group.data.description,
          });
        } else {
          toast.ErrorNotify(group.data);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading group:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // USE EFFECT ***************************************************
  React.useEffect(() => {
    getGroupById();
  }, [id]);
  // RETURN *******************************************************
  return (
    <form id="createTaskGroupForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش گروه وظایف"
            : "ثبت گروه وظایف جدید"
        }
        subtitle="اطلاعات گروه وظایف را وارد نمایید."
        icon={<PersonAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createTaskGroupForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={4} sm={6} sx={{ mx: 'auto' }}>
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
          <Grid item xs={4} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`توضیحات`}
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
      </ModalLayout>
    </form >
  );
};
export default CreateTaskGroupModal;
