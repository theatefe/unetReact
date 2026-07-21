import React from 'react';
// API *************************************************
import GroupUpdateApi from '../../../api/Group/Update';
import GroupCreateApi from '../../../api/Group/Add';
import GetGroupApi from '../../../api/Group/GetOne';
// TOAST ************************************************
import * as toast from '../../Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import GroupAddRoundedIcon from '@mui/icons-material/GroupAddRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateGroupModal = (props) => {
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
        .required("عنوان گروه الزامی است")
        .min(3, "عنوان گروه باید حداقل ۳ کاراکتر باشد"),
      description: Yup.string(),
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
      "description": values.description,
    }
    if (id) {
      //updated
      const updated = await GroupUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('اطلاعات گروه با موفقیت بروزرسانی شد');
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
      const created = await GroupCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("ثبت گروه با موفقیت انجام شد");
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
  // GET Group ***********************************************
  const getGroupById = async () => {
    if (id) {
      try {
        const group = await GetGroupApi(token, id);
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
        console.error("Error loading coach:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getGroupById();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createGroupForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش گروه"
            : "ثبت گروه جدید"
        }
        subtitle="اطلاعات گروه را وارد نمایید."
        icon={<GroupAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createGroupForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={12}>
            <TextField
              fullWidth
              label={`نام *`}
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
          <Grid item xs={12} sm={12}>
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
              multiline={true}
              rows={2}
            />
          </Grid>
        </Grid>
      </ModalLayout>
    </form >
  );
};
export default CreateGroupModal;
