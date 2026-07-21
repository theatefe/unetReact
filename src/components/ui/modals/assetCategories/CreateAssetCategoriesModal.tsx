import React from 'react';
// API *************************************************
import AssetCategoriesUpdateApi from '../../../api/AssetCategoriy/Update';
import AssetCategoriesCreateApi from '../../../api/AssetCategoriy/Add';
import GetAssetCategoriesApi from '../../../api/AssetCategoriy/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
// MUi Icon **************************************************
import PersonAddRoundedIcon from '@mui/icons-material/Category';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ***********************************************

const CreateAssetCategoryModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, locationList
  } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [parents, setParents] = React.useState([]);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      parentId: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("عنوان دسته بندی الزامی است")
        .min(3, "عنوان دسته بندی باید حداقل ۳ کاراکتر باشد"),
      description: Yup.string(),
      parentId: Yup.mixed()
        .required("انتخاب دسته بندی الزامی است"),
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
      "parentCategoryId": values.parentId == 0 ? null : values.parentId,
      "name": values.name,
      "description": values.description,
    }
    if (id) {
      //updated
      const updated = await AssetCategoriesUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('دسته بندی با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data.error);
        setSending(false);
      }
    } else {
      // created
      const created = await AssetCategoriesCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("دسته بندی جدید با موفقیت ثبت شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data.error);
        setSending(false);
      }
    }
  };
  // GET getAssetCategory ********************************************
  const getAssetCategory = async () => {
    if (id) {
      try {
        const assetCategory = await GetAssetCategoriesApi(token, id);
        if (assetCategory.status === 200) {
          formik.setValues({
            name: assetCategory.data.name || "",
            description: assetCategory.data.description || "",
            parentId: assetCategory.data.parentCategoryId == null ? 0 : assetCategory.data.parentCategoryId,
          });
        } else {
          toast.ErrorNotify(assetCategory.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading assetCategory:", error);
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
      value: item.categoryId, label: item.name,
    }));
    setParents([{ value: 0, label: "بدون دسته بندی" }, ...result]);
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getAssetCategory();
    parentList();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createAssetCategoryForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش گروه"
            : "ثبت گروه جدید"
        }
        subtitle="اطلاعات گروه را وارد نمایید."
        icon={<PersonAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createAssetCategoryForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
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
                  label=" دسته بندی *"
                  error={formik.touched.parentId && Boolean(formik.errors.parentId)}
                  helperText={formik.touched.parentId && typeof formik.errors.parentId === 'string' ? formik.errors.parentId : undefined}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`عنوان  *`}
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
          <Grid item xs={12} sm={12} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`توضیحات `}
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
export default CreateAssetCategoryModal;
