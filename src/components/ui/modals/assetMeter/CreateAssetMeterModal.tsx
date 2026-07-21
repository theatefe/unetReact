import React from 'react';
// API *************************************************
import AssetMeterUpdateApi from '../../../api/AssetMeter/Update';
import AssetMeterCreateApi from '../../../api/AssetMeter/Add';
import GetAssetMeterApi from '../../../api/AssetMeter/GetOne';
import GetAllAssetMeterTypesApi from '../../../api/AssetMeterType/GetAll';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
// MUi Icon **************************************************
import AddRoundedIcon from '@mui/icons-material/AddRounded';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const CreateAssetMeterModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, assetId
  } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [types, setTypes] = React.useState([]);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      currentValue: 0,
      assetMeterTypeId: "",
    },
    validationSchema: Yup.object({
      initialValue: Yup.string(),
      //.required("میزان اولیه الزامی است"),
      assetMeterTypeId: Yup.mixed()
        .required("انتخاب شاخص الزامی است"),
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
  // GET ASSET METER **********************************************
  const getAssetMeter = async () => {
    if (id && assetId) {
      try {
        const meter = await GetAssetMeterApi(token, assetId, id);
        if (meter.status === 200) {
          formik.setValues({
            currentValue: meter.data.currentValue || "",
            assetMeterTypeId: meter.data.assetMeterTypeId || "",
          });
        } else {
          toast.ErrorNotify(meter.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading meter:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // GET AssetMeterTypes ****************************************
  const getAssetMeterTypes = async () => {
    const types = await GetAllAssetMeterTypesApi(token);
    if (types.status === 200) {
      const list = types.data.map((item) => ({
        label: item.name + ' واحد: ' + item.unit,
        value: item.assetMeterTypeId,
      }))
      setTypes(list);
    }
  }
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "assetMeterTypeId": values.assetMeterTypeId,
      "initialValue": values.currentValue,
    }
    if (id) {
      //updated
      const updated = await AssetMeterUpdateApi(token, assetId, values.currentValue, id);
      if (updated.status === 200) {
        toast.SuccessNotify('شاخص دارایی با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data.error);
        setSending(false);
      }
    } else {
      // created
      const created = await AssetMeterCreateApi(token, assetId, body);
      if (created.status === 200) {
        toast.SuccessNotify("شاخص جدید با موفقیت ثبت شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data.error);
        setSending(false);
      }
    }
  };
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getAssetMeter();
    getAssetMeterTypes();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="createAssetMeter" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش شاخص دارایی"
            : "ثبت شاخص دارایی جدید"
        }
        subtitle="اطلاعات شاخص دارایی را وارد نمایید."
        icon={<AddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createAssetMeter"}
        onClose={handleCancel}>
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          {!id ? (<Grid item xs={6} sm={6} sx={{ mx: 'auto' }}>
            <Autocomplete
              disablePortal={false}
              fullWidth
              options={types}
              size="small"
              value={types.find((option) => option.value === formik.values.assetMeterTypeId) || null}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              onChange={(event, item) => {
                formik.setFieldValue("assetMeterTypeId", item ? item.value : "");
              }}
              renderInput={(params) => (
                <TextField
                  fullWidth
                  id="assetMeterTypeId"
                  name="assetMeterTypeId"
                  type="text"
                  {...params}
                  size="small"
                  label=" انتخاب شاخص *"
                  error={formik.touched.assetMeterTypeId && Boolean(formik.errors.assetMeterTypeId)}
                  helperText={formik.touched.assetMeterTypeId && typeof formik.errors.assetMeterTypeId === 'string' ? formik.errors.assetMeterTypeId : undefined}
                />
              )}
            />
          </Grid>) : (<></>)}
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`میزان شاخص  *`}
              variant="outlined"
              name="currentValue"
              value={formik.values.currentValue}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.currentValue && Boolean(formik.errors.currentValue)}
              helperText={formik.touched.currentValue && formik.errors.currentValue}
              size="small"
            />
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default CreateAssetMeterModal;
