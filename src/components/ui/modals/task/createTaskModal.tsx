import React from 'react';

// API *************************************************
import TaskUpdateApi from '../../../api/TaskTemplate/Update';
import TaskCreateApi from '../../../api/TaskTemplate/Add';
import GetTaskApi from '../../../api/TaskTemplate/GetOne';
import GetAllTaskGroupApi from '../../../api/TaskGroup/GetAll';
// TOAST ************************************************
import * as toast from '../../Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import LoadingButton from '@mui/lab/LoadingButton';
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
import SendIcon from '@mui/icons-material/Send';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// redux seters ************************************************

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
  height: 'auto',
  maxHeight: '90vh',
  overflowY: {
    xs: 'auto',
    sm: 'auto',
    md: 'visible',
  },
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 3,
  borderRadius: 2,
};

const CreateTaskModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [groups, setGroups] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      description: "",
      groupId:"",
      defaultEstimatedCost: "",
      safetyConsidration: "",
      operationalInstruction: "",
    },
    validationSchema: Yup.object({
      description: Yup.string()
        .required("شرح وظیفه الزامی است")
        .min(3, "شرح وظیفه باید حداقل ۳ کاراکتر باشد"),
      groupId: Yup.string()
        .required("انتخاب گروه الزامی است"),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // HANDLE CLOSE *******************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "description": values.description,
      "isChecklist": true,
      "taskTemplateGroupId": values.groupId,
      "safetyConsidration": values.safetyConsidration,
      "defaultEstimatedCost": values.defaultEstimatedCost,
      "operationalInstruction": values.operationalInstruction,
    }
    if (id) {
      //updated
      const updated = await TaskUpdateApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('اطلاعات الگوی وظیفه با موفقیت بروزرسانی شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data);
        handleCancel();
        setSending(false);
      }
    } else {
      // created
      const created = await TaskCreateApi(token, body);
      if (created.status === 200) {
        toast.SuccessNotify("ثبت الگوی وظیفه با موفقیت انجام شد");
        handleCancel();
        setSending(false);
        list();
      } else {
        toast.ErrorNotify(created.data);
        handleCancel();
        setSending(false);
      }
    }
  };
  // GET TASK ************************************************
  const getTaskById = async () => {
    if (id) {
      try {
        const task = await GetTaskApi(token, id);
        if (task.status === 200) {
          formik.setValues({
            description: task.data.description,
            groupId: task.data.taskTemplateGroupId,
            operationalInstruction: task.data.operationalInstruction,
            defaultEstimatedCost: task.data.defaultEstimatedCost,
            safetyConsidration: task.data.safetyConsidration,
          });
        } else {
          toast.ErrorNotify(task.data);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading task:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // GET ALL Group ***********************************************
  const getAllGroup = async () => {
    const groups = await GetAllTaskGroupApi(token);
    if (groups.status === 200) {
      const list = groups.data.map((item) => ({
        label: item.name,
        value: item.id,
      }))
      setGroups(list);
    }
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getAllGroup();
    getTaskById();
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
          <Typography variant="h6" gutterBottom>
            {id ? `ویرایش الگوی وظیفه ` : ` ثبت وظیفه جدید`}
          </Typography>
        </Grid>
        <hr />
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
            <Grid item xs={6} md={12} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`شرح وظیفه *`}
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
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={groups}
                size="small"
                value={groups.find((option) => option.value === formik.values.groupId) || null}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("groupId", item ? item.value : "");
                }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    id="groupId"
                    name="groupId"
                    type="text"
                    {...params}
                    size="small"
                    label="انتخاب گروه بندی "
                    error={formik.touched.groupId && Boolean(formik.errors.groupId)}
                    helperText={formik.touched.groupId && typeof formik.errors.groupId === 'string' ? formik.errors.groupId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`برآورد هزینه `}
                variant="outlined"
                name="defaultEstimatedCost"
                value={formik.values.defaultEstimatedCost}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.defaultEstimatedCost && Boolean(formik.errors.defaultEstimatedCost)}
                helperText={formik.touched.defaultEstimatedCost && formik.errors.defaultEstimatedCost}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`دستور ایمنی، نکات حفاظتی `}
                variant="outlined"
                name="safetyConsidration"
                value={formik.values.safetyConsidration}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.safetyConsidration && Boolean(formik.errors.safetyConsidration)}
                helperText={formik.touched.safetyConsidration && formik.errors.safetyConsidration}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`دستور اجرایی، نحوه انجام کار`}
                variant="outlined"
                name="operationalInstruction"
                value={formik.values.operationalInstruction}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.operationalInstruction && Boolean(formik.errors.operationalInstruction)}
                helperText={formik.touched.operationalInstruction && formik.errors.operationalInstruction}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6} sx={{ mx: 'auto' }}></Grid>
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
    </Modal >
  );
};
export default CreateTaskModal;
