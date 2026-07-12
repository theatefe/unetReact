import React from 'react';
// API *************************************************
import AllTaskTemplatesApi from '../../../api/TaskTemplate/GetAll';
import GetWorkOrderTasksApi from '../../../api/WorkOrderTask/GetAll';
import AssignWorkOrderTaskApi from '../../../api/WorkOrderTask/Add';
import DeleteWorkOrderTaskApi from '../../../api/WorkOrderTask/Delete';
import GetRecommendTasksAiApi from '../../../api/Ai/RecommendTasks';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Grid,
  TextField,
  Button,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddCircleOutlineIcon from '@mui/icons-material/AutoAwesome';
import CancelIcon from "@mui/icons-material/Cancel";
import AddIcon from "@mui/icons-material/Add";
import { LoadingButton } from "@mui/lab";
import Autocomplete from "@mui/material/Autocomplete";
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// redux seters ************************************************

const AssignWorkOrdertTaskModal = (props) => {
  const { token, id, name, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [allTasks, setAllTasks] = React.useState([]);
  const [recommendTasks, setRecommendTasks] = React.useState([]);
  const [workOrderTasks, setWorkOrderTasks] = React.useState([]);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      description: "",
      templateId: "",
      sequenceNumber: "",
      estimatedCost: "",
    },
    validationSchema: Yup.object({
      description: Yup.string()
        .required("توضیحات الزامی است"),
      templateId: Yup.mixed()
        .required("وظیفه انتخاب نشده است "),
      sequenceNumber: Yup.string()
        .required("ترتیب الویت الزامی است"),
      estimatedCost: Yup.string()
        .required("هزینه تخمینی الزامی است"),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // Get Tasks *****************************************************
  const GetTasks = async () => {
    if (!id) return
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
  // Get Recommend Task Ai *****************************************
  const getRecommandTask = async () => {
    const result = await GetRecommendTasksAiApi(token, id);
    if (result.status === 200) {
      const list = result.data?.recommendedTaskIds.map((task) => ({
        label: task.description,
        value: task.templateId,
      }));
      setRecommendTasks(list);
    } else {
      toast.ErrorNotify(result.data);
    }
  }
  // Get WorkOrderTasks  ********************************************
  const getWorkOrderTasks = async () => {
    if (!id) return
    try {
      const result = await GetWorkOrderTasksApi(token, id);
      if (result.status === 200) {
        setWorkOrderTasks(result.data)
      } else {
        toast.ErrorNotify(result.data);
      }
    } catch (error) {
      console.error("Error loading WorkOrder tasks:", error);
    }
  }
  // HANDLE DELETE TASK **********************************
  const handleDeleteTask = async (taskId: string) => {
    const deleted = await DeleteWorkOrderTaskApi(token, taskId);
    if (deleted.status === 204) {
      toast.SuccessNotify("باموفقیت حذف شد");
      getWorkOrderTasks();
    } else {
      toast.ErrorNotify(deleted);
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
    setAllTasks([]);
    setWorkOrderTasks([]);
  };
  // handle assign task *****************************************
  const submitForm = async (values) => {
    const body = {
      "workOrderId": id,
      "templateId": values.templateId,
      "description": values.description,
      "sequenceNumber": values.sequenceNumber,
      "isChecklist": true,
      "taskStatusCode": "NotStarted",
      "estimatedCost": values.estimatedCost,
    }
    const created = await AssignWorkOrderTaskApi(token, body);
    if (created.status === 201) {
      toast.SuccessNotify("باموفقیت ثبت شد");
      setSending(false);
      getWorkOrderTasks();
    }
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    GetTasks();
    getWorkOrderTasks();
  }, [id]);
  // RETURN **************************************************
  return (
    <Dialog
      open={openModal}
      onClose={() => setOpenModal(false)}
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
      <DialogTitle
        sx={{
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: '1.3rem',
        }}
      >
        مدیریت وظایف
        <IconButton onClick={handleCancel}>
          <CloseIcon sx={{ fontSize: '1.5rem' }} />
        </IconButton>
      </DialogTitle>
      <Divider />

      <DialogContent sx={{ p: 0, bgcolor: "Background.paper" }}>
        <Box
          sx={{
            display: "flex",
            gap: 2.2,
            p: 2.2,
            minHeight: "62vh",
            alignItems: "stretch",
          }}
        >
          {/* ===== Task List ===== */}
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
            <Box sx={{ p: 2, borderBottom: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: "1rem" }}>
                  لیست وظایف ثبت شده
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", mt: 0.5 }}>
                  {workOrderTasks?.length ? `${workOrderTasks.length} مورد` : "هنوز موردی ثبت نشده"}
                </Typography>
              </Box>

              <Button
                onClick={() => {
                  getRecommandTask();
                }}
                // sx={{
                //   backgroundColor: '#2a5298',
                //   }}
                color="warning"
                variant="outlined"
                disableElevation
                endIcon={<AddCircleOutlineIcon />}
              >
                پیشنهاد هوش مصنوعی
              </Button>
            </Box>

            <Box sx={{ p: 1.5, overflowY: "auto", flex: 1 }}>
              {workOrderTasks?.length ? (
                workOrderTasks.map((task, index) => (
                  <Box
                    key={task.taskId ?? index}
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
                      {index + 1} - {task.description}
                    </Typography>

                    <Button
                      size="small"
                      color="error"
                      variant="outlined"
                      onClick={() => handleDeleteTask(task.taskId)}
                      sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        bgcolor: "transparent",
                      }}
                    >
                      حذف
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
          </Box>

          {/* ===== Form ===== */}
          <Box
            sx={{
              width: "40%",
              borderRadius: 3,
              bgcolor: "white",
              boxShadow: "0 8px 28px rgba(0,0,0,0.04)",
              border: "1px solid rgba(0,0,0,0.05)",
              p: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: "1rem" }}>
                ثبت وظیفه جدید
              </Typography>
              <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", mt: 0.5 }}>
                اطلاعات را وارد کنید و روی «ثبت» بزنید.
              </Typography>
            </Box>

            <Divider sx={{ borderColor: "rgba(0,0,0,0.06)" }} />

            <Box component="form" onSubmit={formik.handleSubmit} sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    fullWidth
                    size="small"
                    options={allTasks}
                    value={
                      allTasks.find((option) => option.value === formik.values.templateId) || null
                    }
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    onChange={(event, item) => {
                      formik.setFieldValue("templateId", item ? item.value : "");
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="انتخاب وظیفه"
                        error={formik.touched.templateId && Boolean(formik.errors.templateId)}
                        helperText={
                          formik.touched.templateId
                            ? typeof formik.errors.templateId === "string"
                              ? formik.errors.templateId
                              : ""
                            : ""
                        }
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="توضیحات"
                    size="small"
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.description && Boolean(formik.errors.description)}
                    helperText={
                      formik.touched.description ? formik.errors.description : ""
                    }
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="الویت در لیست"
                    size="small"
                    name="sequenceNumber"
                    value={formik.values.sequenceNumber}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.sequenceNumber && Boolean(formik.errors.sequenceNumber)}
                    helperText={
                      formik.touched.sequenceNumber ? formik.errors.sequenceNumber : ""
                    }
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="هزینه تخمینی"
                    size="small"
                    name="estimatedCost"
                    value={formik.values.estimatedCost}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.estimatedCost && Boolean(formik.errors.estimatedCost)}
                    helperText={
                      formik.touched.estimatedCost ? formik.errors.estimatedCost : ""
                    }
                  />
                </Grid>
              </Grid>

              {/* ===== Action bar ===== */}
              <Box
                sx={{
                  mt: "auto",
                  pt: 2,
                  display: "flex",
                  gap: 1.2,
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <LoadingButton
                  size="medium"
                  color="success"
                  type="submit"
                  startIcon={<AddIcon />}
                  loading={sending}
                  loadingPosition="start"
                  variant="contained"
                  disabled={sending}
                  sx={{ borderRadius: 2 }}
                >
                  ثبت
                </LoadingButton>

                <Button
                  variant="outlined"
                  color="error"
                  endIcon={<CancelIcon />}
                  onClick={() => {
                    handleCancel();
                    // اگر sending state در جای دیگری مدیریت میشه، همان را نگه دار
                    // setSending(false);
                  }}
                  sx={{ borderRadius: 2 }}
                >
                  انصراف
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
export default AssignWorkOrdertTaskModal;
