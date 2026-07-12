import React from 'react';
// API *********************************************
/* *************************************************/
import FailureClassListApi from '../../../../api/FailureClass/GetAll';
import MemberListApi from '../../../../api/Department/GroupMembers';
import AssignWorkOrderApi from '../../../../api/WorkOrder/Assign';
// MUI *********************************************
/* *************************************************/
import {
  Box, Grid, Typography, TextField, Autocomplete, Chip, ChipProps
} from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import DoneIcon from '@mui/icons-material/TaskAltRounded';
// Formik & yup **************************************
/* **************************************************/
import { useFormik } from 'formik';
import * as Yup from 'yup';

//  COMPONENT //
const AssignToPersonComponent = (props: any) => {
  const {
    token, workOrder, showAiSummary, analyzeClass
  } = props;
  // HOOKS FORM *************************************
  const [sending, setSending] = React.useState(false);
  /* ************************************************/
  //options list
  const [isSubmit, setIsSubmit] = React.useState(false);
  const [buttonText, setButtonText] = React.useState('ثبت و تایید دیتا');
  const [failureClassList, setFailureClassList] = React.useState([]);
  const [problemList, setProblemList] = React.useState([]);
  const [membersGroup, setMembersGroup] = React.useState([]);
  // FORMIK *****************************************
  /* ************************************************/
  const formik = useFormik({
    initialValues: {
      userId: "",
      description: "",
      failureClassId: "",
      problemCodeId: ""
    },
    validationSchema: Yup.object({
      userId: Yup.string()
        .required("انتخاب مجری الزامی است"),
      description: Yup.string()
        .required("توضیحات ارجاع الزامی است"),
      failureClassId: Yup.string()
        .required("انتخاب کلاس خرابی الزامی است"),
      problemCodeId: Yup.string()
        .required("انتخاب کد خرابی الزامی است"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      submitForm(values);
    },
  });
  // FETCH DATA *************************************
  /* ************************************************/
  // Member List
  const getMemberList = async () => {
    try {
      const result = await MemberListApi(token, workOrder?.departmentId);
      if (result.status === 200) {
        const userList = result.data.map((item) => ({
          label: item.name + ' ' + item.family,
          value: item.id,
        }))
        setMembersGroup(userList);
      } else {
        console.error("Error loading result:", result);
      }
    } catch (error) {
      console.error("Error loading result:", error);
    }
  }
  // Failure Class List
  const getFailureClassList = async () => {
    try {
      const classes = await FailureClassListApi(token);
      if (classes.status === 200) {
        const classList = classes.data.map((item) => ({
          label: item.name,
          value: item.failureClassId,
          problemCodes: item.problemCodes,
        }))
        setFailureClassList(classList);
      } else {
        // setOpenModal(false);
      }
    } catch (error) {
      console.error("Error loading classList:", error);
      // setOpenModal(false);
    }
  }
  // Problem Code List
  const getProblemCodeList = (classId: any) => {
    const selectedFailureClass = failureClassList.find(
      item => item.value === classId
    );
    if (!selectedFailureClass) {
      setProblemList([]);
      return;
    }
    const problemCodes = selectedFailureClass.problemCodes.map(item => ({
      label: item.name,
      value: item.problemCodeId,
    }));
    setProblemList(problemCodes);
  }
  // CONFIDENCE
  const getConfidenceStatus = (
    analyzeClass: any
  ): {
    label: string;
    color: ChipProps["color"];
  } => {
    if (analyzeClass.confidence >= 0.8) {
      return {
        label: "قابل اعتماد",
        color: "success",
      };
    }

    if (analyzeClass.confidence >= 0.5) {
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
  const confidenceStatus = getConfidenceStatus(analyzeClass);
  // SUBMIT ******************************************
  /* ************************************************/
  const submitForm = async (values) => {
    setSending(true);
    const body = {
      "workOrderId": workOrder.workOrderId,
      "userId": values.userId,
      "problemCode": values.problemCodeId,
      "comment": values.description,
    }
    if (workOrder) {
      //Asiged
      const result = await AssignWorkOrderApi(token, workOrder.workOrderId, body);
      if (result.status === 200) {
        setIsSubmit(true);
        setButtonText('ثبت شد');
        setSending(false);
      } else {
       // handleCancel();
      }
    };
  }
  // USE EFFECT **************************************
  /* ************************************************/
  React.useEffect(() => {
    getMemberList();
    getFailureClassList();
  }, []);
  // RETURN ****************************************
  /* ***********************************************/
  return (
    <Box
      sx={{
        mt: 1,
        width: "100%",
        borderRadius: 3,
        bgcolor: "white",
        boxShadow: "0 8px 28px rgba(0,0,0,0.04)",
        border: "1px solid rgba(0,0,0,0.05)",
        p: 1.75,
        display: "flex",
        flexDirection: "column",
        gap: 1.25,
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
      >
        <Box>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 16,
              color: "#3f3f8c",
            }}
          >
            تنظیمات اجرای درخواست
            {isSubmit ? <DoneIcon color='success' className='mx-2' /> : <></>}
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              display: "block",
              mt: 0.5,
            }}
          >
            مجری، کلاس خرابی و اطلاعات تکمیلی را مشخص کنید.
          </Typography>
        </Box>

        {showAiSummary && (
          <>
            <Chip
              size="medium"
              color="warning"
              label={analyzeClass?.failureClassName + ' - ' + analyzeClass?.problemCodeDescription}
            />
            <Chip
              size="small"
              color={confidenceStatus.color}
              label={`${confidenceStatus.label}  ${(
                analyzeClass.confidence * 100
              ).toFixed(0)}%`}
            />
          </>
        )}
      </Box>
      <Box component="form" onSubmit={formik.handleSubmit} sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Grid container spacing={1.5}>
          <Grid item xs={6}>
            <Autocomplete
              disablePortal
              fullWidth
              size="small"
              options={membersGroup}
              disabled={isSubmit}
              value={
                membersGroup.find((option) => option.value === formik.values.userId) || null
              }
              isOptionEqualToValue={(option, value) => option.value === value.value}
              onChange={(event, item) => {
                formik.setFieldValue("userId", item ? item.value : "");
              }}
              renderInput={(params) => (
                <TextField
                  fullWidth
                  id="userId"
                  name="userId"
                  type="text"
                  {...params}
                  label="انتخاب مجری"
                  error={formik.touched.userId && Boolean(formik.errors.userId)}
                  helperText={
                    formik.touched.userId
                      ? typeof formik.errors.userId === "string"
                        ? formik.errors.userId
                        : ""
                      : ""
                  }
                  disabled={isSubmit}
                />
              )}
            />
          </Grid>
          <Grid item xs={3}>
            <Autocomplete
              disablePortal
              fullWidth
              size="small"
              disabled={isSubmit}
              options={failureClassList}
              value={
                failureClassList.find((option) => option.value === formik.values.failureClassId) || null
              }
              isOptionEqualToValue={(option, value) => option.value === value.value}
              onChange={(event, item) => {
                formik.setFieldValue("failureClassId", item ? item.value : "");
                getProblemCodeList(item.value);
              }}
              renderInput={(params) => (
                <TextField
                  fullWidth
                  id="failureClassId"
                  name="failureClassId"
                  type="text"
                  {...params}
                  label="انتخاب کلاس خرابی"
                  error={formik.touched.failureClassId && Boolean(formik.errors.failureClassId)}
                  helperText={
                    formik.touched.failureClassId
                      ? typeof formik.errors.failureClassId === "string"
                        ? formik.errors.failureClassId
                        : ""
                      : ""
                  }
                  disabled={isSubmit}
                />
              )}
            />
          </Grid>
          <Grid item xs={3}>
            <Autocomplete
              disablePortal
              fullWidth
              size="small"
              disabled={isSubmit}
              options={problemList}
              value={
                problemList.find((option) => option.value === formik.values.problemCodeId) || null
              }
              isOptionEqualToValue={(option, value) => option.value === value.value}
              onChange={(event, item) => {
                formik.setFieldValue("problemCodeId", item ? item.value : "");
              }}
              renderInput={(params) => (
                <TextField
                  fullWidth
                  id="problemCodeId"
                  name="problemCodeId"
                  type="text"
                  {...params}
                  label="انتخاب کد خرابی"
                  error={formik.touched.problemCodeId && Boolean(formik.errors.problemCodeId)}
                  helperText={
                    formik.touched.problemCodeId
                      ? typeof formik.errors.problemCodeId === "string"
                        ? formik.errors.problemCodeId
                        : ""
                      : ""
                  }
                  disabled={isSubmit}
                />
              )}
            />
          </Grid>
          <Grid item xs={10}>
            <TextField
              fullWidth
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
              disabled={isSubmit}
            />
          </Grid>
          <Grid item xs={2}>
            <LoadingButton
              size="medium"
              color="success"
              type="submit"
              startIcon={<SendIcon />}
              loading={sending}
              loadingPosition="start"
              variant="contained"
              disabled={sending || isSubmit}
              sx={{ borderRadius: 2, width:'100%' }}
            >
              {buttonText}
            </LoadingButton>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
export default AssignToPersonComponent;
