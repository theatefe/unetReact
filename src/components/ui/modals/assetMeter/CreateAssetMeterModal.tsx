import React from 'react';
// API *************************************************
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
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import TipsAndUpdatesRoundedIcon from "@mui/icons-material/TipsAndUpdatesRounded";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
import {
  Box, ButtonBase, Chip, Collapse, InputAdornment, Stack, Typography
} from '@mui/material';
// redux seters **********************************************

const CreateAssetMeterModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, assetId
  } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [types, setTypes] = React.useState([]);
  const [showConverter, setShowConverter] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      currentValue: 0,
      assetMeterTypeId: "",
      maxUpdateValue: 0,
      warningTimeHours:0,
      convertToHs: 0,
    },
    validationSchema: Yup.object({
      currentValue: Yup.string()
        .required("میزان کارکرد اولیه الزامی است"),
      assetMeterTypeId: Yup.mixed()
        .required("نوع کارکرد الزامی است"),
      maxUpdateValue: Yup.string()
        .required(" فاصله زمانی بروزرسانی کارکرد الزامی است"),
      warningTimeHours: Yup.string()
        .required("مدت زمان برای اعلام هشدار را وارد نمایید"),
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
            convertToHs: 0,
            currentValue: meter.data.currentValue || "",
            assetMeterTypeId: meter.data.assetMeterTypeId || "",
            maxUpdateValue: meter.data.maxUpdateTimeHours || "",
            warningTimeHours: meter.data.warningTimeHours || "",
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
      "maxUpdateTimeHours": values.maxUpdateValue,
      "warningTimeHours": values.warningTimeHours,
    }
      const created = await AssetMeterCreateApi(token, assetId, body);
      if (created.status === 200) {
        toast.SuccessNotify("کارکرد جدید با موفقیت ثبت شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data.error);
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
            ? "ویرایش کارکرد تجهیز"
            : "ثبت شاخص کارکرد تجهیز جدید"
        }
        subtitle="اطلاعات تعریف شاخص کارکرد تجهیز را وارد نمایید."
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
                  label=" شاخص کارکرد تجهیز *"
                  error={formik.touched.assetMeterTypeId && Boolean(formik.errors.assetMeterTypeId)}
                  helperText={formik.touched.assetMeterTypeId && typeof formik.errors.assetMeterTypeId === 'string' ? formik.errors.assetMeterTypeId : undefined}
                />
              )}
            />
          </Grid>) : (<></>)}
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`میزان کارکرد اولیه *`}
              variant="outlined"
              name="currentValue"
              type='number'
              value={formik.values.currentValue}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.currentValue && Boolean(formik.errors.currentValue)}
              helperText={formik.touched.currentValue && formik.errors.currentValue}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={` حداکثر فاصله زمانی بروزرسانی کارکرد (واحد: ساعت) *`}
              variant="outlined"
              name="maxUpdateValue"
              type='number'
              value={formik.values.maxUpdateValue}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.maxUpdateValue && Boolean(formik.errors.maxUpdateValue)}
              helperText={formik.touched.maxUpdateValue && formik.errors.maxUpdateValue}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`  مدت زمان اعلام هشدار (واحد: ساعت) *`}
              variant="outlined"
              name="warningTimeHours"
              type='number'
              value={formik.values.warningTimeHours}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.warningTimeHours && Boolean(formik.errors.warningTimeHours)}
              helperText={formik.touched.warningTimeHours && formik.errors.warningTimeHours}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={12} sx={{ mx: "auto" }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              justifyContent="flex-end"
            >
              <ButtonBase
                onClick={() => setShowConverter((prev) => !prev)}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,

                  px: 1.25,
                  py: 0.6,

                  borderRadius: 2,

                  color: "#2563EB",

                  transition: "all .2s",

                  "&:hover": {
                    bgcolor: "#EFF6FF",
                  },
                }}
              >
                <TipsAndUpdatesRoundedIcon fontSize="small" />

                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  تبدیل روز به ساعت
                </Typography>

                {showConverter ? (
                  <ExpandLessRoundedIcon fontSize="small" />
                ) : (
                  <ExpandMoreRoundedIcon fontSize="small" />
                )}
              </ButtonBase>

              <Collapse
                in={showConverter}
                orientation="horizontal"
              >
                <TextField
                  size="small"
                  label="روز"
                  type="number"
                  name="convertToHs"
                  value={formik.values.convertToHs}
                  onChange={formik.handleChange}
                  sx={{
                    width: 210,
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Chip
                          icon={<AccessTimeRoundedIcon />}
                          label={`${Number(formik.values.convertToHs || 0) * 24} ساعت`}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </InputAdornment>
                    ),
                  }}
                />
              </Collapse>
            </Stack>
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default CreateAssetMeterModal;
