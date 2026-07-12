import React from 'react';
// API *********************************************
/* *************************************************/
import TaskTemplateGroupListApi from '../../../../api/TaskGroup/GetAll';
import GetWorkOrderTasksApi from '../../../../api/WorkOrderTask/GetAll';
import DeleteWorkOrderTaskApi from '../../../../api/WorkOrderTask/Delete';
// TOAST *******************************************
/* *************************************************/
import * as toast from '../../../../ui/Toast';
// MUI *********************************************
/* *************************************************/
import {
  Box, Grid, Typography, TextField, Autocomplete, Chip, Button, Divider, ChipProps
} from '@mui/material';
// MUi Icon ****************************************
import DoneIcon from '@mui/icons-material/TaskAltRounded';
import AddIcon from "@mui/icons-material/Add";
// Formik & yup ************************************
/* *************************************************/
import { useFormik } from 'formik';
import * as Yup from 'yup';

//  COMPONENT //
const AssignTasksComponent = (props: any) => {
  const { token, workOrder, showAiSummary, analyzeTasks } = props;
  // HOOKS FORM *************************************
  /* ************************************************/
  //options list
  const [taskGroupList, setTaskGroupList] = React.useState([]);
  const [taskList, setTaskList] = React.useState([]);
  const [woTaskList, setWoTaskList] = React.useState([]);
  // FORMIK *****************************************
  /* ************************************************/
  const formik = useFormik({
    initialValues: {
      userId: "",
      description: "",
      taskGroupId: "",
      taskId: "",
      sequenceNumber: "",
      estimatedCost: "",
      failureClassId: "",
      problemCodeId: ""

    },
    validationSchema: Yup.object({
      description: Yup.string()
        .required("توضیحات الزامی است"),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      submitForm(values);
      resetForm();
    },
  });
  // FETCH DATA *************************************
  /* ************************************************/
  // TaskTemplate Group List
  const getTaskTemplateGroups = async () => {
    try {
      const groups = await TaskTemplateGroupListApi(token);
      if (groups.status === 200) {
        const groupsList = groups.data.map((item) => ({
          label: item.name,
          value: item.id,
          taskTemplates: item.taskTemplates,
        }));
        setTaskGroupList(groupsList);
      } else {
        toast.ErrorNotify(groups.data.error);
      }
    } catch (error) {
      console.error("Error loading groups:", error);
    }
  }
  // TaskTemplate List
  const getTaskTemplateList = (groupId: any) => {
    const selectedTaskGroup = taskGroupList.find(
      item => item.value === groupId
    );
    if (!selectedTaskGroup) {
      setTaskList([]);
      return;
    }

    const taskTemplates = selectedTaskGroup.taskTemplates.map(item => ({
      label: item.description,
      value: item.templateId,
    }));

    setTaskList(taskTemplates);
  }
  // WorkorderTask List
  const getWorkOrderTasks = async () => {
    if (!workOrder) return
    try {
      const result = await GetWorkOrderTasksApi(token, workOrder.id);
      if (result.status === 200) {
        setWoTaskList(result.data)
      } else {
        toast.ErrorNotify(result.data);
      }
    } catch (error) {
      console.error("Error loading WorkOrder tasks:", error);
    }
  }
  // Delete WorkorderTask
  const handleDeleteTask = async (taskId: string) => {
    const deleted = await DeleteWorkOrderTaskApi(token, taskId);
    if (deleted.status === 204) {
      toast.SuccessNotify("باموفقیت حذف شد");
      getWorkOrderTasks();
    } else {
      toast.ErrorNotify(deleted);
    }
  }
  // CONFIDENCE
  const getConfidenceStatus = (
    analyzeTasks: any
  ): {
    label: string;
    color: ChipProps["color"];
  } => {
    if (analyzeTasks.confidence >= 0.8) {
      return {
        label: "قابل اعتماد",
        color: "success",
      };
    }

    if (analyzeTasks.confidence >= 0.5) {
      return {
        label: "نسبتاً قابل اعتماد",
        color: "warning",
      };
    }

    return {
      label: "نیازمند بررسی",
      color: "error",
    };
  };
  const confidenceStatus = getConfidenceStatus(analyzeTasks);
  // SUBMIT ******************************************
  /* ************************************************/
  const submitForm = async (values) => {
    // const body = {
    //   "workOrderId": workOrder.id,
    //   "userId": values.userId,
    //   "comment": values.description,
    // }
    // if (workOrder.id) {
    //   //closed
    //   const closed = await AssignWorkOrderApi(token, workOrder.id, body);
    //   if (closed.status === 200) {
    //     toast.SuccessNotify('دستورکار با موفقیت تخصیص داده شد');
    //     handleCancel();
    //     setSending(false);
    //     list()
    //   } else {
    //     toast.ErrorNotify(closed.data);
    //     handleCancel();
    //     setSending(false);
    //   }
    // };
  }
  // USE EFFECT **************************************
  /* ************************************************/
  React.useEffect(() => {
    getTaskTemplateGroups();
  }, []);
  // RETURN ****************************************
  /* ***********************************************/
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1,
        pt: 1,
        minHeight: "30vh",
        alignItems: "stretch",
      }}
    >
      {/* ===== Form ===== */}
      <Box
        sx={{
          width: "50%",
          borderRadius: 3,
          bgcolor: "white",
          boxShadow: "0 4px 18px rgba(106,110,191,.07)",
          border: "1px solid rgba(0,0,0,0.05)",
          p: 1.75,
          display: "flex",
          flexDirection: "column",
          gap: 1.25,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 16,
              color: "#3f3f8c",
            }}
          >
            ثبت وظیفه جدید
            {woTaskList.length > 0 ? <DoneIcon color='success' className='mx-2' /> : <></>}
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              display: "block",
              mt: 0.5,
            }}
          >
            اطلاعات مربوطه را وارد کرده و به لیست اضافه کنید.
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
                options={taskGroupList}
                value={
                  taskGroupList.find((option) => option.value === formik.values.taskGroupId) || null
                }
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("taskGroupId", item ? item.value : "");
                  getTaskTemplateList(item.value);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="انتخاب گروه وظایف"
                    error={formik.touched.taskGroupId && Boolean(formik.errors.taskGroupId)}
                    helperText={
                      formik.touched.taskGroupId
                        ? typeof formik.errors.taskGroupId === "string"
                          ? formik.errors.taskGroupId
                          : ""
                        : ""
                    }
                  />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <Autocomplete
                disablePortal
                fullWidth
                size="small"
                options={taskList}
                value={
                  taskList.find((option) => option.value === formik.values.taskId) || null
                }
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("taskId", item ? item.value : "");
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="انتخاب وظیفه"
                    error={formik.touched.taskId && Boolean(formik.errors.taskId)}
                    helperText={
                      formik.touched.taskId
                        ? typeof formik.errors.taskId === "string"
                          ? formik.errors.taskId
                          : ""
                        : ""
                    }
                  />
                )}
              />
            </Grid>
            <Grid item xs={6}>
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

            <Grid item xs={6}>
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

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={2}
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

          </Grid>

          {/* ===== Action bar ===== */}
          <Box
            sx={{
              mt: "auto",
              pt: 2,
              display: "flex",
              gap: 1.2,
              justifyContent: "end",
              alignItems: "center",
            }}
          >
            <Button
              size="medium"
              color="success"
              startIcon={<AddIcon />}
              variant="outlined"
              //disabled={sending}
              sx={{ borderRadius: 2 }}
            //onSubmit={}
            >
              اضافه کردن به لیست
            </Button>
          </Box>
        </Box>
      </Box>
      {/* ===== Task List ===== */}
      <Box
        sx={{
          width: "50%",
          borderRadius: 3,
          bgcolor: "white",
          boxShadow: "0 4px 18px rgba(106,110,191,.07)",
          border: "1px solid rgba(0,0,0,0.05)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: 2, borderBottom: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 16,
                color: "#3f3f8c",
              }}
            >
              لیست وظایف ثبت شده
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                display: "block",
                mt: 0.5,
              }}
            >
              {woTaskList?.length ? `${woTaskList.length} مورد` : "هنوز موردی ثبت نشده است"}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ p: 1.5, overflowY: "auto", flex: 1 }}>
          {woTaskList?.length ? (
            woTaskList.map((task, index) => (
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
                    boxShadow: "0 4px 18px rgba(106,110,191,.07)",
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
              <Typography variant="subtitle2"
                sx={{ color: "text.secondary" }}>
                یک وظیفه جدید ثبت کنید.
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
export default AssignTasksComponent;
