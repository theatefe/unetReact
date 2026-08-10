import React from 'react';
// API *************************************************
import PmScheduleCreateApi from '../../../api/PmSchedule/Create';
import PmScheduleUpdateApi from '../../../api/PmSchedule/Update';
import GetOnePmApi from '../../../api/PmSchedule/GetOne';
import AllTaskTemplatesApi from '../../../api/TaskTemplate/GetAll';
import GetAllAssetsApi from '../../../api/Asset/GetAll';
import GetAllDepartmentsApi from '../../../api/Department/GetAll';
import GetAllAssetMeterTypesApi from '../../../api/AssetMeter/GetAllByAssetId';
import GetAllWorkOrderPriority from '../../../api/WorkOrderPriority/GetAll';
import GetAllWorkOrderTypesApi from '../../../api/WorkOrderType/GetAll';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import {
  Box,
  Dialog,
  DialogContent,
  Typography,
  Grid,
  TextField,
  Button,
  Divider,
  Paper,
  Avatar,
} from "@mui/material";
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
import AddPmIcon from '@mui/icons-material/AddCircle';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded';
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// UI ******************************************************
import DatePickersInputWithTime from '../../formElement/DatePickerInputWithTime';
import { georgianDateWithTime, jalaliDateWithTime } from './../../../helpers/convertDate.helper';
import { ToInt } from './../../../helpers/NumberTools';
// modal header *********************************************
import ModalHeader from "./../../../modalLayout/ModalHeader";
// redux seters **********************************************

const scheduleTypes = [
  {
    value: "calendar",
    label: "دوره تناوب",
    description: "برنامه براساس دوره تناوب و بازه تکرار",
    icon: <CalendarMonthRoundedIcon />,
    color: "#2563EB",
  },
  {
    value: "runtime",
    label: "کارکرد تجهیز",
    description: "براساس کارکرد های تجهیز",
    icon: <SpeedRoundedIcon />,
    color: "#F59E0B",
  },
];

const CreatePmWorkOrderModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list
  } = props;
  // HOOKS FORM **************************************************
  const [assets, setAssets] = React.useState([]);
  const [departments, setDepartments] = React.useState([]);
  const [allTasks, setAllTasks] = React.useState([]);
  const [selectedTasks, setSelectedTasks] = React.useState([]);
  const [typeList, setTypeList] = React.useState([]);
  const [workorderTypeList, setWorkorderTypeList] = React.useState([]);
  const [priorities, setPriorities] = React.useState([]);
  const [assetMeterTypeList, setAssetMeterTypeList] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  const [pmNextDueDate, setPmNextDueDate] = React.useState(null);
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
      pmNextDueDate: null,
      pmNextDueDateChanged: false,
      pmFrequencyType: "",
      frequencyInterval: "",
      pmMeterTypeId: "",
      pmMeterInterval: "",
      durationDays: "",
      pmType: null,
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
      durationDays: Yup.number()
        .required("مهلت زمان انجام کار الزامی است"),
      pmFrequencyType: Yup.string().when("pmType", {
        is: "calendar",
        then: (schema) =>
          schema.required("دوره تناوب الزامی است"),
        otherwise: (schema) =>
          schema.notRequired(),
      }),
      frequencyInterval: Yup.number().when("pmType", {
        is: "calendar",
        then: (schema) =>
          schema
            .required("بازه تکرار الزامی است")
            .min(1),
        otherwise: (schema) =>
          schema.notRequired(),
      }),

      pmMeterTypeId: Yup.string().when("pmType", {
        is: "runtime",
        then: (schema) =>
          schema.required("شاخص برنامه‌ریزی الزامی است"),
        otherwise: (schema) =>
          schema.notRequired(),
      }),
      pmMeterInterval: Yup.number().when("pmType", {
        is: "runtime",
        then: (schema) =>
          schema
            .required("میزان کارکرد الزامی است")
            .min(1),
        otherwise: (schema) =>
          schema.notRequired(),
      }),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // HANDLE CLOSE **********************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const workorderType = workorderTypeList.find((type) => type.name == "PM");
    if (id) {
      //updated
      const body = {
        "assetId": values.assetId,
        "title": values.title,
        "description": values.description,
        "workOrderTypeId": workorderType?.typeId, // PM
        "frequencyType": values.pmType == "calendar" ? values.pmFrequencyType : null,
        "frequencyInterval": values.pmType == "calendar" ? Number(values.frequencyInterval) : null,
        "nextDueDate": values.pmNextDueDateChanged ? georgianDateWithTime(ToInt(values.pmNextDueDate)) : pmNextDueDate,
        "defaultDepartmentId": values.departmentId,
        "priorityCode": values.priorityCode,
        "taskTemplateIds": selectedTasks?.map((item) => item.value) ?? [],
        "pmMeterTypeId": values.pmType == "runtime" ? values.pmMeterTypeId : null,
        "pmMeterInterval": values.pmType == "runtime" ? Number(values.pmMeterInterval) : null,
        "workOrderDurationDays": Number(values.durationDays),
      }
      const updated = await PmScheduleUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('برنامه پیشگیرانه با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data.error);
        setSending(false);
      }
    } else {
      // created
      const body = {
        "assetId": values.assetId,
        "workOrderTypeId": workorderType?.typeId, // PM
        "departmentId": values.departmentId,
        "priorityCode": values.priorityCode,
        "description": values.description,
        "title": values.title,
        "isPreventiveMaintenance": true,
        "pmFrequencyType": values.pmType == "calendar" ? values.pmFrequencyType : null,
        "frequencyInterval": values.pmType == "calendar" ? Number(values.frequencyInterval) : null,
        "pmNextDueDate": values.pmNextDueDate ? georgianDateWithTime(ToInt(values.pmNextDueDate)) : pmNextDueDate,
        "workOrderDurationDays": Number(values.durationDays),
        "pmTaskTemplateIds": selectedTasks?.map((item) => item.value) ?? [],
        "pmMeterTypeId": values.pmType == "runtime" ? values.pmMeterTypeId : null,
        "pmMeterInterval": values.pmType == "runtime" ? Number(values.pmMeterInterval) : null,
      }
      const created = await PmScheduleCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("برنامه پیشگیرانه با موفقیت ثبت شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data.error);
        setSending(false);
      }
      // }
    };
  }
  // GET Pm Schadule ***************************************
  const getPmSchedule = async () => {
    if (id) {
      try {
        const pmItem = await GetOnePmApi(token, id);
        if (pmItem.status === 200) {
          formik.setValues({
            title: pmItem.data.title || "",
            description: pmItem.data.description || "",
            assetId: pmItem.data.assetId,
            priorityCode: pmItem.data.prioretyCode,
            departmentId: pmItem.data.departmentId,
            pmNextDueDate: jalaliDateWithTime(pmItem.data.nextDueDate) || null,
            pmNextDueDateChanged: false,
            pmFrequencyType: pmItem.data.frequencyType,
            frequencyInterval: pmItem.data.frequencyInterval,
            pmMeterTypeId: pmItem.data.pmMeterTypeId,
            pmMeterInterval: pmItem.data.pmMeterInterval,
            pmType: pmItem.data.pmMeterTypeId == null ? "calendar" : "runtime",
            durationDays: pmItem.data.durationDays,
          });
          if (pmItem.data.tasks.length > 0) {
            const list = pmItem.data.tasks.map((task) => ({
              label: task.description,
              value: task.templateId,
            }));
            setSelectedTasks(list)
          }
          setPmNextDueDate(pmItem.data.nextDueDate);
        } else {
          toast.ErrorNotify(pmItem.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading pmItem:", error);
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
      const statuses = list.data.map((item) => ({
        label: item.name,
        value: item.departmentId,
      }))
      setDepartments(statuses);
    }
  }
  // GET METER TYPE ********************************************
  const getMeterTypeList = async (assetId) => {
    const list = await GetAllAssetMeterTypesApi(token, assetId);
    if (list.status === 200) {
      const meters = list.data.map((item) => ({
        label: item.meterTypeName,
        value: item.assetMeterTypeId,
      }))
      setAssetMeterTypeList(meters);
    }
  }
  // GET WORK OREDR TYPE LIST ***********************************
  const getWorkOrdrTypeList = async () => {
    const list = await GetAllWorkOrderTypesApi(token);
    if (list.status === 200) {
      setWorkorderTypeList(list.data);
    }
  }
  /*************************************************************/
  const getTypeList = () => {
    const types = [
      {
        label: "روزانه",
        value: 1,
      },
      {
        label: "هفتگی",
        value: 2,
      },
      {
        label: "دو هفته یکبار",
        value: 3,
      },
      {
        label: "ماهانه",
        value: 4,
      },
      {
        label: "سه ماه یکبار",
        value: 5,
      },
      {
        label: "شش ماه یکبار",
        value: 6,
      },
      {
        label: "سالانه",
        value: 7,
      },
    ];
    setTypeList(types);
  }
  // GET WORK OREDR PRIORITIES LIST *****************************
  const getPriorityList = async () => {
    const list = await GetAllWorkOrderPriority(token);
    if (list.status === 200) {
      const types = list.data.map((item) => ({
        label: item.description,
        value: item.code,
      }))
      setPriorities(types);
    }
  }
  // Get Tasks *****************************************************
  const GetTasks = async () => {
    try {
      const tasks = await AllTaskTemplatesApi(token);
      if (tasks.status === 200) {
        const list = tasks.data.map((task) => ({
          label: task.description,
          value: task.templateId,
        }));
        setAllTasks(list);
      } else {
        toast.ErrorNotify(tasks.data);
      }
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  }
  // USE EFFECT ***********************************************
  React.useEffect(() => {
    getPmSchedule();
    getDepartments();
    getWorkOrdrTypeList();
    getAssets();
    getTypeList();
    getPriorityList();
    GetTasks();
  }, [id]);
  // RETURN **************************************************
  return (
    <Dialog
      open={openModal}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: "hidden",
          boxShadow: 8,
        },
      }}
    >
      {/* ===== Header with Close button ===== */}
      <ModalHeader
        title={"ثبت برنامه نگهداری پیشگیرانه جدید"}
        subtitle={"اطلاعات فرم زیر را به منظور ایجاد برنامه نگهداری پیشگیرانه تعمیرات تکمیل نمایید."}
        icon={<AddPmIcon />}
        onClose={handleCancel}
      />

      <Divider sx={{ mb: 1 }} />

      <DialogContent sx={{ p: 0, bgcolor: "Background.paper" }}>
        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            p: 1,
            minHeight: "53vh",
            alignItems: "stretch",
          }}
        >
          {/* ===== Form ===== */}
          <Box
            sx={{
              width: "70%",
              borderRadius: 3,
              bgcolor: "white",
              boxShadow: "0 8px 28px rgba(0,0,0,0.04)",
              border: "1px solid rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <Box sx={{ p: 1.5, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
              <Typography sx={{ fontWeight: 800, fontSize: "1rem" }}>
                ثبت درخواست پیشگیرانه
              </Typography>
            </Box>

            <Box sx={{ p: 1, pt: 2, overflowY: "auto", flex: 1 }}>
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
                  <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
                    <Autocomplete
                      disablePortal={false}
                      fullWidth
                      options={assets}
                      size="small"
                      value={assets.find((option) => option.value === formik.values.assetId) || null}
                      isOptionEqualToValue={(option, value) => option.value === value.value}
                      onChange={(event, item) => {
                        formik.setFieldValue("assetId", item ? item.value : "");
                        getMeterTypeList(item.value);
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
                      disablePortal={false}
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
                      rows={2}
                    />
                  </Grid>
                  <Grid item xs={12} md={7} sx={{ mx: 'auto' }}>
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
                          <ToggleButton key={item.value} value={item.value}>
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
                  <Grid item xs={12} md={5} sx={{ mx: 'auto' }}>
                    <TextField
                      fullWidth
                      label={'مهلت انجام کار (روز) *'}
                      variant="outlined"
                      type="number"
                      name="durationDays"
                      value={formik.values.durationDays}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.durationDays && Boolean(formik.errors.durationDays)}
                      helperText={formik.touched.durationDays && formik.errors.durationDays}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 4,
                        border: "1px solid #E5E7EB",
                        bgcolor: "#fff",
                      }}
                    >
                      {/* Header */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 2,
                        }}
                      >
                        <Box>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: 16,
                              color: "#111827",
                            }}
                          >
                            تنظیمات زمان‌بندی PM
                          </Typography>

                          <Typography
                            sx={{
                              mt: .3,
                              fontSize: 12,
                              color: "#6B7280",
                            }}
                          >
                            نحوه اجرای برنامه نگهداری پیشگیرانه را انتخاب کنید.
                          </Typography>
                        </Box>
                      </Box>

                      {/* Options */}
                      <Grid container spacing={1.5}>
                        {scheduleTypes.map((item) => {
                          const active = formik.values.pmType === item.value;

                          return (
                            <Grid item xs={12} md={6} key={item.value}>
                              <Box
                                onClick={() =>
                                  formik.setFieldValue("pmType", item.value)
                                }
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1.5,
                                  p: 1.4,
                                  borderRadius: 3,
                                  cursor: "pointer",
                                  transition: ".25s",
                                  border: active
                                    ? `2px solid ${item.color}`
                                    : "1px solid #E5E7EB",
                                  bgcolor: active ? `${item.color}10` : "#FAFAFA",

                                  "&:hover": {
                                    borderColor: item.color,
                                    bgcolor: `${item.color}08`,
                                  },
                                }}
                              >
                                <Avatar
                                  sx={{
                                    width: 42,
                                    height: 42,
                                    bgcolor: active ? item.color : "#F1F5F9",
                                    color: active ? "#fff" : "#64748B",
                                  }}
                                >
                                  {item.icon}
                                </Avatar>

                                <Box flex={1}>
                                  <Typography
                                    sx={{
                                      fontWeight: 700,
                                      fontSize: 13.5,
                                    }}
                                  >
                                    {item.label}
                                  </Typography>

                                  <Typography
                                    sx={{
                                      mt: .3,
                                      color: "#64748B",
                                      fontSize: 11.5,
                                    }}
                                  >
                                    {item.description}
                                  </Typography>
                                </Box>

                                <CheckCircleRoundedIcon
                                  sx={{
                                    fontSize: 22,
                                    color: active ? item.color : "#D1D5DB",
                                  }}
                                />
                              </Box>
                            </Grid>
                          );
                        })}
                      </Grid>
                    </Paper>
                  </Grid>
                  {formik.values.pmType == "calendar" && (
                    <Grid item xs={12}>
                      <Typography
                        sx={{
                          mx: 1,
                          mb: 1,
                          fontWeight: 600,
                          color: "#374151",
                        }}
                      >
                        دوره تناوب
                      </Typography>
                      <Paper
                        elevation={0}
                        sx={{
                          mt: 1,
                          p: 2.5,
                          borderRadius: 3,
                          border: "1px solid #E5E7EB",
                          bgcolor: "#FCFCFD",
                        }}
                      >
                        <ToggleButtonGroup
                          exclusive
                          fullWidth
                          value={formik.values.pmFrequencyType}
                          onChange={(e, value) => {
                            if (value !== null) {
                              formik.setFieldValue(
                                "pmFrequencyType",
                                value
                              );
                            }
                          }}
                          sx={{
                            bgcolor: "#f5f5f5d1",
                            borderRadius: 3,
                            p: .5,
                            "& .MuiToggleButton-root": {
                              border: 0,
                              borderRadius: 2,
                              py: 1.4,
                              textTransform: "none",
                              fontWeight: 600,
                              color: "#929292",
                              transition: ".25s",
                              "&.Mui-selected": {
                                bgcolor: "#2563EB",
                                color: "#fff",
                                boxShadow:
                                  "0 8px 20px rgba(37,99,235,.25)",
                                "&:hover": {
                                  bgcolor: "#1D4ED8",
                                }
                              }
                            }
                          }}
                        >
                          {typeList.map((item) => (

                            <ToggleButton
                              key={item.value}
                              value={item.value}
                            >
                              {item.label}
                            </ToggleButton>

                          ))}
                        </ToggleButtonGroup>
                        {formik.touched.pmFrequencyType &&
                          formik.errors.pmFrequencyType && (
                            <Typography
                              color="error"
                              fontSize={12}
                              mt={1}
                            >
                              {formik.errors.pmFrequencyType}
                            </Typography>
                          )}
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: 13,
                            my: 2,
                            color: "#374151",
                          }}
                        >
                          تنظیمات اجرای برنامه
                        </Typography>
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={4} >
                            <TextField
                              fullWidth
                              label="بازه تکرار"
                              variant="outlined"
                              name="frequencyInterval"
                              value={formik.values.frequencyInterval}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              error={
                                formik.touched.frequencyInterval &&
                                Boolean(formik.errors.frequencyInterval)
                              }
                              helperText={
                                formik.touched.frequencyInterval &&
                                formik.errors.frequencyInterval
                              }
                              size="small"
                            />
                          </Grid>
                          <Grid item xs={12} md={8}>
                            <DatePickersInputWithTime
                              setSelectedDate={(date: Date) => {
                                formik.setFieldValue("pmNextDueDate", date);
                                formik.setFieldValue("pmNextDueDateChanged", true);
                              }}
                              selectedDate={formik.values.pmNextDueDate}
                              fullWidth
                              label={`تاریخ انجام PM `}
                            />
                            {formik.touched.pmNextDueDate && typeof formik.errors.pmNextDueDate === 'string' && (
                              <div style={{ color: "red", fontSize: 10, marginTop: 4 }}>
                                {formik.errors.pmNextDueDate}
                              </div>
                            )}
                          </Grid>
                        </Grid>
                      </Paper>
                    </Grid>
                  )}
                  {formik.values.pmType == "runtime" && (
                    <Grid item xs={12}>
                      <Typography
                        sx={{
                          mx: 1,
                          mb: 1,
                          fontWeight: 600,
                          color: "#374151",
                        }}
                      >
                        کارکرد تجهیز برنامه‌ریزی
                      </Typography>
                      <Paper
                        elevation={0}
                        sx={{
                          mt: 1,
                          p: 2.5,
                          borderRadius: 3,
                          border: "1px solid #E5E7EB",
                          bgcolor: "#FCFCFD",
                        }}
                      >
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={8}>
                            <Autocomplete
                              disablePortal={false}
                              fullWidth
                              options={assetMeterTypeList}
                              size="small"
                              value={assetMeterTypeList.find((option) => option.value === formik.values.pmMeterTypeId) || null}
                              isOptionEqualToValue={(option, value) => option.value === value.value}
                              onChange={(event, item) => {
                                formik.setFieldValue("pmMeterTypeId", item ? item.value : "");
                                getMeterTypeList(item.value);
                              }}
                              renderInput={(params) => (
                                <TextField
                                  fullWidth
                                  id="pmMeterTypeId"
                                  name="pmMeterTypeId"
                                  type="text"
                                  {...params}
                                  size="small"
                                  label="انتخاب کارکرد تجهیز"
                                  error={formik.touched.pmMeterTypeId && Boolean(formik.errors.pmMeterTypeId)}
                                  helperText={formik.touched.pmMeterTypeId && typeof formik.errors.pmMeterTypeId === 'string' ? formik.errors.pmMeterTypeId : undefined}
                                />
                              )}
                            />
                          </Grid>
                          <Grid item xs={12} md={4} >
                            <TextField
                              fullWidth
                              label="بازه تکرار"
                              variant="outlined"
                              name="pmMeterInterval"
                              value={formik.values.pmMeterInterval}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              error={
                                formik.touched.pmMeterInterval &&
                                Boolean(formik.errors.pmMeterInterval)
                              }
                              helperText={
                                formik.touched.pmMeterInterval &&
                                formik.errors.pmMeterInterval
                              }
                              size="small"
                            />
                          </Grid>
                        </Grid>
                      </Paper>
                    </Grid>
                  )}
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
                </Grid>
              </form>
            </Box>
          </Box>

          {/* ===== TASKS ===== */}
          <Box
            sx={{
              width: "30%",
              borderRadius: 3,
              bgcolor: "white",
              boxShadow: "0 8px 28px rgba(0,0,0,0.04)",
              border: "1px solid rgba(0,0,0,0.05)",
              p: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box sx={{ p: 1, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
              <Typography sx={{ fontWeight: 800, fontSize: "1rem" }}>
                لیست وظایف درخواست
              </Typography>
            </Box>

            <Box sx={{ p: 1, py: 2, overflowY: "auto", flex: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Autocomplete
                    multiple
                    disablePortal={false}
                    fullWidth
                    size="small"
                    options={allTasks}
                    getOptionLabel={(option) => option.label}
                    value={selectedTasks}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    onChange={(event, items) => {
                      setSelectedTasks(items);
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="انتخاب وظیفه"
                      />
                    )}
                  />

                  <Divider sx={{ pt: 3 }}>
                    <Typography sx={{ color: "text.secondary" }} variant="subtitle2">
                      وظایف انتخاب شده
                    </Typography>
                  </Divider>

                  <Box sx={{ p: 1.5, overflowY: "auto", flex: 1 }}>
                    {selectedTasks?.length ? (
                      selectedTasks.map((task, index) => (
                        <Box
                          key={task.value ?? index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 2,
                            px: 1.5,
                            py: 1.2,
                            mb: 1,
                            borderRadius: 2.5,
                            border: "1px solid rgba(0,0,0,0.06)",
                            bgcolor: "rgba(0,0,0,0.015)",
                            "&:hover": {
                              bgcolor: "white",
                              boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                            },
                          }}
                        >
                          <Typography sx={{ fontSize: "0.95rem", fontWeight: 650 }}>
                            {index + 1} - {task.label}
                          </Typography>

                          <Button
                            size="small"
                            color="error"
                            variant="outlined"
                            onClick={() =>
                              setSelectedTasks((prev) =>
                                prev.filter((t) => t.value !== task.value)
                              )
                            }
                            sx={{
                              borderRadius: 2,
                              textTransform: "none",
                              bgcolor: "transparent",
                            }}
                          >
                            حذف از لیست
                          </Button>
                        </Box>
                      ))
                    ) : (
                      <Box sx={{ p: 2, textAlign: "center" }}>
                        <Typography sx={{ color: "text.secondary" }} variant="caption">
                          برای شروع، یک وظیفه جدید ثبت کنید.
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog >
  );
};
export default CreatePmWorkOrderModal;
