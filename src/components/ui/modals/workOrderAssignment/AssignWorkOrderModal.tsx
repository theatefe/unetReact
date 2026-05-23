import React from 'react';
// API *************************************************
import AssignWorkOrderApi from '../../../api/WorkOrder/Assign';
import GetWorkOrderApi from '../../../api/WorkOrder/GetOne';
import GetGroupMembersApi from '../../../api/Department/GroupMembers';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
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
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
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

const AssignWorkOrderModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [workOrder, setWorkOrder] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  const [membersGroup, setMembersGroup] = React.useState([]);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      userId: "",
      description: "",
    },
    validationSchema: Yup.object({
      description: Yup.string()
        .required("توضیحات الزامی است"),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "workOrderId": id,
      "userId": values.userId,
      "comment": values.description,
    }
    if (id) {
      //closed
      const closed = await AssignWorkOrderApi(token, id, body);
      if (closed.status === 200) {
        toast.SuccessNotify('دستورکار با موفقیت تخصیص داده شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(closed.data);
        handleCancel();
        setSending(false);
      }
    };
  }
  // GET WorkOrder ************************************************
  const getWorkOrder = async () => {
    if (id) {
      try {
        const workOrder = await GetWorkOrderApi(token, id);
        if (workOrder.status === 200) {
          setWorkOrder(workOrder.data);
        } else {
          toast.ErrorNotify(workOrder.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading workOrder:", error);
        setOpenModal(false);
      }
    }
  }
  // GET Group Members ************************************************
  const getGroupMembers = async () => {
    if (workOrder) {
      try {
        const members = await GetGroupMembersApi(token, workOrder.departmentId);
        if (members.status === 200) {
          const userList = members.data.map((item) => ({
            label: item.name +''+ item.family,
            value: item.id,
          }))
          setMembersGroup(userList);
        } else {
          toast.ErrorNotify(members.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading members:", error);
        setOpenModal(false);
      }
    }
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getWorkOrder();
    getGroupMembers();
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
            {`تعیین مسئول دستورکار`}
          </Typography>
        </Grid>
        <hr />
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
            <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={membersGroup}
                size="small"
                value={membersGroup.find((option) => option.value === formik.values.userId) || null}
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
                    size="small"
                    label="انتخاب کاربر دپارتمان "
                    error={formik.touched.userId && Boolean(formik.errors.userId)}
                    helperText={formik.touched.userId && typeof formik.errors.userId === 'string' ? formik.errors.userId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`توضیحات *`}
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
export default AssignWorkOrderModal;
