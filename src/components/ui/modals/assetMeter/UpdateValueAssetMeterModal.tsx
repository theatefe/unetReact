import React from 'react';
// API *************************************************
import GetAssetMeterApi from '../../../api/AssetMeter/GetOne';
import UpdateValueAssetMeterApi from '../../../api/AssetMeter/Update';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import AddRoundedIcon from '@mui/icons-material/AddRounded';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
import {
  Box, ButtonBase, Chip, Collapse, InputAdornment, Stack, Typography
} from '@mui/material';
// redux seters **********************************************

const UpdateValueAssetMeterModal = (props) => {
  const {
    token, assetId, id, openModal, setOpenModal, list
  } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [meterData, setMeterData] = React.useState(null);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      currentValue: 0,
    },
    validationSchema: Yup.object({
      currentValue: Yup.string()
        .required("مقدار کارکرد جدید الزامی است"),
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
    if (id) {
      try {
        const meter = await GetAssetMeterApi(token, assetId, id);
        if (meter.status === 200) {
          setMeterData(meter.data);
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
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "currentValue": Number(values.currentValue),
      "maxUpdateTimeHours": Number(meterData.maxUpdateTimeHours),
      "warningTimeHours": Number(meterData.warningTimeHours),
    }
    const updated = await UpdateValueAssetMeterApi(token, assetId, id, body);
    if (updated.status === 200) {
      toast.SuccessNotify("کارکرد جدید با موفقیت بروزرسانی شد");
      handleCancel();
      setSending(false);
      list();
    } else {
      toast.ErrorNotify(updated.data.error);
      setSending(false);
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
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="updateValueAssetMeter" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "بروزرسانی مقدار کارکرد تجهیز"
            : "ثبت شاخص کارکرد تجهیز جدید"
        }
        subtitle="مقدار به‌روز شده کارکرد تجهیز را وارد کنید."
        icon={<AddRoundedIcon />}
        submitText={
          id
            ? "بروزرسانی"
            : "ثبت "
        }
        formId={"updateValueAssetMeter"}
        onClose={handleCancel}>
        <Grid container columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} sm={12} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`میزان بروز کارکرد تجهیز *`}
              type='number'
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
export default UpdateValueAssetMeterModal;
