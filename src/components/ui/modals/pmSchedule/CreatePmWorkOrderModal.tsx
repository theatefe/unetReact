import React from 'react';
// API *************************************************
import PmScheduleCreateApi from '../../../api/PmSchedule/Create';
import PmScheduleUpdateApi from '../../../api/PmSchedule/Update';
import GetOnePmApi from '../../../api/PmSchedule/GetOne';
import AllTaskTemplatesApi from '../../../api/TaskTemplate/GetAll';
import GetAllAssetsApi from '../../../api/Asset/GetAll';
import GetAllDepartmentsApi from '../../../api/Department/GetAll';
import GetAllPmMeterTypesApi from '../../../api/AssetMeterType/GetAll';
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
  const [meterTypeList, setMeterTypeList] = React.useState([]);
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
      pmNextDueDate: Yup.string()
        .required("زمان شروع درخواست الزامی است"),
      pmFrequencyType: Yup.string()
        .required("انتخاب شاخص برنامه‌ریزی الزامی است"),
      frequencyInterval: Yup.string()
        .required("میزان کارکرد شاخص الزامی است"),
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
    const workorderTypeId = workorderTypeList.find((type) => type.name == "PM");
    if (id) {
      //updated
      const body = {
        "assetId": values.assetId,
        "title": values.title,
        "description": values.description,
        "workOrderTypeId": workorderTypeId, // PM
        "frequencyType": values.pmFrequencyType,
        "frequencyInterval": values.frequencyInterval,
        "nextDueDate": values.pmNextDueDate ? georgianDateWithTime(ToInt(values.pmNextDueDate)) : pmNextDueDate,
        "defaultDepartmentId": values.departmentId,
        "defaultPriorityId": "65555551-5555-5555-5555-555555555511",
        "pmMeterTypeId": values.pmMeterTypeId,
        "pmMeterInterval": values.pmMeterInterval,
        "taskTemplateIds": selectedTasks?.map((item) => item.value) ?? [],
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
        "workOrderTypeId": workorderTypeId, // PM
        "departmentId": values.departmentId,
        "priorityCode": values.priorityCode,
        "description": values.description,
        "title": values.title,
        "isPreventiveMaintenance": true,
        "pmFrequencyType": values.pmFrequencyType,
        "frequencyInterval": Number(values.frequencyInterval),
        "pmNextDueDate": values.pmNextDueDate ? georgianDateWithTime(ToInt(values.pmNextDueDate)) : pmNextDueDate,
        "pmTaskTemplateIds": selectedTasks?.map((item) => item.value) ?? [],
        "pmMeterTypeId": values.pmMeterTypeId,
        "pmMeterInterval": Number(values.pmMeterInterval),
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
  const getMeterTypeList = async () => {
    const list = await GetAllPmMeterTypesApi(token);
    if (list.status === 200) {
      const meters = list.data.map((item) => ({
        label: item.name,
        value: item.assetMeterTypeId,
      }))
      setMeterTypeList(meters);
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
    // const types = [{
    //   label: "None",
    //   value: 0,
    // },
    // {
    //   label: "Daily",
    //   value: 1,
    // }
    //   , {
    //   label: "Weekly",
    //   value: 2,
    // }
    //   , {
    //   label: "BiWeekly",
    //   value: 3,
    // }
    //   , {
    //   label: "Monthly",
    //   value: 4,
    // }
    //   , {
    //   label: "Quarterly",
    //   value: 5,
    // }
    //   , {
    //   label: "SemiAnnually",
    //   value: 6,
    // }
    //   , {
    //   label: "Annually",
    //   value: 7,
    // }]
    const types = [
      {
        label: "بدون تکرار",
        value: 0,
      },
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
    getMeterTypeList();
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
              width: "60%",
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
                      rows={4}
                    />
                  </Grid>
                  <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
                    <Autocomplete
                      disablePortal={false}
                      fullWidth
                      options={typeList}
                      size="small"
                      value={typeList.find((option) => option.value === formik.values.pmFrequencyType) || null}
                      isOptionEqualToValue={(option, value) => option.value === value.value}
                      onChange={(event, item) => {
                        formik.setFieldValue("pmFrequencyType", item ? item.value : "");
                      }}
                      renderInput={(params) => (
                        <TextField
                          fullWidth
                          id="pmFrequencyType"
                          name="pmFrequencyType"
                          type="text"
                          {...params}
                          size="small"
                          label="دوره تناوب *"
                          error={formik.touched.pmFrequencyType && Boolean(formik.errors.pmFrequencyType)}
                          helperText={formik.touched.pmFrequencyType && typeof formik.errors.pmFrequencyType === 'string' ? formik.errors.pmFrequencyType : undefined}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
                    <TextField
                      fullWidth
                      label={`بازه تکرار *`}
                      variant="outlined"
                      name="frequencyInterval"
                      value={formik.values.frequencyInterval}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.frequencyInterval && Boolean(formik.errors.frequencyInterval)}
                      helperText={formik.touched.frequencyInterval && formik.errors.frequencyInterval}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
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
                  <Grid item xs={12} md={4} sx={{ mx: 'auto' }}>
                    <DatePickersInputWithTime
                      setSelectedDate={(date: Date) => {
                        formik.setFieldValue("pmNextDueDate", date);
                        formik.setFieldValue("pmNextDueDateChange", true);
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
                  <Grid item xs={6} md={4} sx={{ mx: 'auto' }}>
                    <Autocomplete
                      disablePortal={false}
                      fullWidth
                      options={meterTypeList}
                      size="small"
                      value={meterTypeList.find((option) => option.value === formik.values.pmMeterTypeId) || null}
                      isOptionEqualToValue={(option, value) => option.value === value.value}
                      onChange={(event, item) => {
                        formik.setFieldValue("pmMeterTypeId", item ? item.value : "");
                      }}
                      renderInput={(params) => (
                        <TextField
                          fullWidth
                          id="pmMeterTypeId"
                          name="pmMeterTypeId"
                          type="text"
                          {...params}
                          size="small"
                          label="شاخص برنامه‌ریزی *"
                          error={formik.touched.pmMeterTypeId && Boolean(formik.errors.pmMeterTypeId)}
                          helperText={formik.touched.pmMeterTypeId && typeof formik.errors.pmMeterTypeId === 'string' ? formik.errors.pmMeterTypeId : undefined}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={4} sx={{ mx: 'auto' }}>
                    <TextField
                      fullWidth
                      label={`میزان کارکرد *`}
                      variant="outlined"
                      name="pmMeterInterval"
                      value={formik.values.pmMeterInterval}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.pmMeterInterval && Boolean(formik.errors.pmMeterInterval)}
                      helperText={formik.touched.pmMeterInterval && formik.errors.pmMeterInterval}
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
          </Box>

          {/* ===== TASKS ===== */}
          <Box
            sx={{
              width: "40%",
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

                  <Divider sx={{ pt: 3 }}> وظایف انتخاب شده </Divider>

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
                      <Box sx={{ p: 3, textAlign: "center" }}>
                        <Typography sx={{ color: "text.secondary" }}>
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
    </Dialog>
  );
};
export default CreatePmWorkOrderModal;
