import React from 'react';
// API *************************************************
import TaskUpdateApi from '../../../api/TaskTemplate/Update';
import TaskCreateApi from '../../../api/TaskTemplate/Add';
import GetTaskApi from '../../../api/TaskTemplate/GetOne';
import GetAllTaskGroupApi from '../../../api/TaskGroup/GetAll';
// TOAST ************************************************
import * as toast from '../../Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
// MUi Icon **************************************************
import PersonAddRoundedIcon from '@mui/icons-material/AddRounded';
// Formik & yup ************************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters ************************************************

const CreateTaskModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [groups, setGroups] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      description: "",
      groupId: "",
      defaultEstimatedCost: 0,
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
  // HANDLE CLOSE *******************************************
  const handleCancel = () => {
    setOpenModal(false);
    formik.resetForm();
  };
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "description": values.description,
      "isChecklist": true,
      "taskTemplateGroupId": values.groupId,
      "safetyConsidration": values.safetyConsidration,
      "defaultEstimatedCost": values.defaultEstimatedCost || 0,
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
        toast.ErrorNotify(updated?.data);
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
        toast.ErrorNotify(created?.data);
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
    <form id="createTaskForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={
          id
            ? "ویرایش الگوی وظیفه"
            : "ثبت الگوی وظیفه جدید"
        }
        subtitle="اطلاعات الگوی وظیفه را وارد نمایید."
        icon={<PersonAddRoundedIcon />}
        submitText={
          id
            ? "ویرایش اطلاعات"
            : "ثبت اطلاعات"
        }
        formId={"createTaskForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={6} sm={12} sx={{ mx: 'auto' }}>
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
          <Grid item xs={8} sm={8} sx={{ mx: 'auto' }}>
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
                  label="انتخاب گروه بندی *"
                  error={formik.touched.groupId && Boolean(formik.errors.groupId)}
                  helperText={formik.touched.groupId && typeof formik.errors.groupId === 'string' ? formik.errors.groupId : undefined}
                />
              )}
            />
          </Grid>
          <Grid item xs={4} sm={4} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`برآورد هزینه `}
              variant="outlined"
              name="defaultEstimatedCost"
              type="number"
              value={formik.values.defaultEstimatedCost}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                formik.setFieldValue("defaultEstimatedCost", value);
              }}
              onBlur={formik.handleBlur}
              error={formik.touched.defaultEstimatedCost && Boolean(formik.errors.defaultEstimatedCost)}
              helperText={formik.touched.defaultEstimatedCost && formik.errors.defaultEstimatedCost}
              size="small"
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
            />
          </Grid>
          <Grid item xs={12} sm={12} sx={{ mx: 'auto' }}>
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
          <Grid item xs={12} sm={12} sx={{ mx: 'auto' }}>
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
        </Grid>
      </ModalLayout>
    </form >
  );
};
export default CreateTaskModal;
