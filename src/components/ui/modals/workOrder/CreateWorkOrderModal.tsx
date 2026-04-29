import React from 'react';
// API *************************************************
import WorkOrderCreateApi from '../../../api/WorkOrder/Add';
import WorkOrderUpdateApi from '../../../api/WorkOrder/Update';
import GetOneWorkOrderApi from '../../../api/WorkOrder/GetOne';
import GetAllAssetsApi from '../../../api/Asset/GetAll';
import GetAllDepartmentsApi from '../../../api/Department/GetAll';
import GetAllWorkOrderPriority from '../../../api/WorkOrderPriority/GetAll';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import Autocomplete from "@mui/material/Autocomplete";
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
import SendIcon from '@mui/icons-material/Send';
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import LowPriorityIcon from "@mui/icons-material/LowPriority";
import KeyboardDoubleArrowUpIcon from "@mui/icons-material/KeyboardDoubleArrowUp";
import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// UI ******************************************************
import DatePickersInputWithTime from '../../formElement/DatePickerInputWithTime';
import { georgianDateWithTime, jalaliDateWithTime } from './../../../helpers/convertDate.helper';
import { ToInt } from './../../../helpers/NumberTools';
// redux seters **********************************************

// STYLE MODAL
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {
    xs: '90%',
    sm: '70%',
    md: 900,
  },
  maxHeight: '90vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 2,
  borderRadius: 2,
};

const CreateWorkOrderModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list
  } = props;
  // HOOKS FORM **************************************************
  const [assets, setAssets] = React.useState([]);
  const [departments, setDepartments] = React.useState([]);
  const [priorities, setPriorities] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  const [plannedStart, setPlannedStart] = React.useState(null);
  const [plannedEnd, setPlannedEnd] = React.useState(null);
  const priorityIcons = {
    LOW: <KeyboardDoubleArrowDownIcon fontSize="small" />,
    MEDIUM: <LowPriorityIcon fontSize="small" />,
    HIGH: <PriorityHighIcon fontSize="small" />,
    CRITICAL: <KeyboardDoubleArrowUpIcon fontSize="small" />
  };
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      priorityCode: "",
      assetId: "",
      departmentId: "",
      plannedStart: null,
      plannedStartChanged: false,
      plannedEnd: null,
      plannedEndChanged: false,
    },
    validationSchema: Yup.object({
      title: Yup.string()
        .required("عنوان درخواست‌ الزامی است"),
      priorityCode: Yup.string()
        .required("انتخاب الویت الزامی است"),
      departmentId: Yup.mixed()
        .required("انتخاب دپارتمان الزامی است"),
      assetId: Yup.string()
        .required("انتخاب تجهیز الزامی است"),
      plannedStart: Yup.string()
        .required("زمان شروع درخواستی الزامی است"),
      plannedEnd: Yup.string()
        .required("انتخاب زمان پایان الزامی است"),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "assetId": values.assetId,
      "workOrderTypeId": "9961efb2-a9a6-4ed4-82be-44822a7f21cc", // CM
      "departmentId": values.departmentId,
      "priorityCode": values.priorityCode,
      "title": values.title,
      "description": values.description,
      "plannedStart": values.plannedStart ? georgianDateWithTime(ToInt(values.plannedStart)) : plannedStart,
      "plannedEnd": values.plannedEnd ? georgianDateWithTime(ToInt(values.plannedEnd)) : plannedEnd,
    }
    if (id) {
      //updated
      const updated = await WorkOrderUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('درخواست‌ با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data.error);
        setSending(false);
      }
    } else {
      // created
      const created = await WorkOrderCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("درخواست‌ جدید با موفقیت ثبت شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data.error);
        setSending(false);
      }
    }
  };
  // GET get WorkOrder ***************************************
  const getWorkOrder = async () => {
    if (id) {
      try {
        const order = await GetOneWorkOrderApi(token, id);
        if (order.status === 200) {
          formik.setValues({
            title: order.data.title || "",
            description: order.data.description || "",
            priorityCode: order.data.priorityCode,
            assetId: order.data.assetId,
            departmentId: order.data.departmentId,
            plannedStart: jalaliDateWithTime(order.data.plannedStart) || null,
            plannedStartChanged: false,
            plannedEnd: jalaliDateWithTime(order.data.plannedEnd) || null,
            plannedEndChanged: false,
          });
          setPlannedStart(order.data.plannedStart);
          setPlannedEnd(order.data.plannedEnd);
        } else {
          toast.ErrorNotify(order.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading order:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // GET ASSETS  *********************************************
  const getAssets = async () => {
    const assets = await GetAllAssetsApi(token);
    if (assets.status === 200) {
      const list = assets.data.map((item) => ({
        label: item.name + ' شماره سریال: ' + item.serialNumber + 'محل استقرار :' + item?.location?.assetLocationName,
        value: item.assetId,
      }))
      setAssets(list);
    }
  }
  // GET DEPARTMENT ********************************************
  const getDepartments = async () => {
    const list = await GetAllDepartmentsApi(token);
    if (list.status === 200) {
      const statuses = list.data.filter((x) => x.parentDepartmentId == null).map((item) => ({
        label: item.name,
        value: item.departmentId,
      }))
      setDepartments(statuses);
    }
  }
  // GET WORK OREDR PRIORITIES LIST *****************************
  const getPriorityList = async () => {
    const list = await GetAllWorkOrderPriority(token);
    if (list.status === 200) {
      const types = list.data.map((item) => ({
        label: item.code,
        value: item.id,
      }))
      setPriorities(types);
    }
  }
  // HANDLE CLOSE **********************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // USE EFFECT ***********************************************
  React.useEffect(() => {
    getWorkOrder();
    getDepartments();
    getAssets();
    getPriorityList();
  }, [id]);
  // RETURN **************************************************
  return (
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} justifyContent="center" alignItems="center">
        <Grid item xs={12} md={12} alignItems="center">
          <Typography variant="h5" gutterBottom>
            {id ? `ویرایش درخواست‌ ${formik.values.title}` : ` ثبت درخواست‌ جدید`}
          </Typography>
        </Grid>
        <hr />
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
            <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`عنوان *`}
                variant="outlined"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title && Boolean(formik.errors.title)}
                helperText={formik.touched.title && formik.errors.title}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={3} sx={{ mx: 'auto' }}>
              <DatePickersInputWithTime
                setSelectedDate={(date: Date) => {
                  formik.setFieldValue("plannedStart", date);
                  formik.setFieldValue("plannedStartChanged", true);
                }}
                selectedDate={formik.values.plannedStart}
                fullWidth
                label={`زمان شروع درخواستی`}
              />
              {formik.touched.plannedStart && typeof formik.errors.plannedStart === 'string' && (
                <div style={{ color: "red", fontSize: 10, marginTop: 4 }}>
                  {formik.errors.plannedStart}
                </div>
              )}
            </Grid>
            <Grid item xs={12} md={3} sx={{ mx: 'auto' }}>
              <DatePickersInputWithTime
                setSelectedDate={(date: Date) => {
                  formik.setFieldValue("plannedEnd", date);
                  formik.setFieldValue("plannedEndChanged", true);
                }}
                selectedDate={formik.values.plannedEnd}
                fullWidth
                label={`زمان پایان درخواستی`}
              />
              {formik.touched.plannedEnd && typeof formik.errors.plannedEnd === 'string' && (
                <div style={{ color: "red", fontSize: 10, marginTop: 4 }}>
                  {formik.errors.plannedEnd}
                </div>
              )}
            </Grid>
            <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
              <Box sx={{ mx: "auto" }}>
                <ToggleButtonGroup
                  color="primary"
                  exclusive
                  fullWidth
                  value={formik.values.priorityCode}
                  onChange={(event, value) => {
                    if (value !== null) {
                      formik.setFieldValue("priorityCode", value);
                    }
                  }}
                  sx={{
                    "& .MuiToggleButton-root": {
                      padding: "6px 10px",
                      display: "flex",
                      gap: "6px"
                    }
                  }}
                >
                  <ToggleButton value={null} disabled={true} className='text-mute text-dark'>
                    {'الویت'}
                  </ToggleButton>
                  {priorities.map((item) => (
                    <ToggleButton key={item.value} value={item.label}>
                      {priorityIcons[item.value]}
                      {item.label}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
              </Box>

              {formik.touched.priorityCode && formik.errors.priorityCode && (
                <div style={{ color: "red", fontSize: 10, marginTop: 4 }}>
                  {formik.errors.priorityCode}
                </div>
              )}

            </Grid>
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={assets}
                size="small"
                value={assets.find((option) => option.value === formik.values.assetId) || null}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("assetId", item ? item.value : "");
                }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    id="assetId"
                    name="assetId"
                    type="text"
                    {...params}
                    size="small"
                    label="انتخاب تجهیز "
                    error={formik.touched.assetId && Boolean(formik.errors.assetId)}
                    helperText={formik.touched.assetId && typeof formik.errors.assetId === 'string' ? formik.errors.assetId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={departments}
                size="small"
                value={departments.find((option) => option.value === formik.values.departmentId) || null}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("departmentId", item ? item.value : "");
                }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    id="departmentId"
                    name="departmentId"
                    type="text"
                    {...params}
                    size="small"
                    label="انتخاب دپارتمان "
                    error={formik.touched.departmentId && Boolean(formik.errors.departmentId)}
                    helperText={formik.touched.departmentId && typeof formik.errors.departmentId === 'string' ? formik.errors.departmentId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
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
                multiline
                rows={4}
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
    </Modal>
  );
};
export default CreateWorkOrderModal;
