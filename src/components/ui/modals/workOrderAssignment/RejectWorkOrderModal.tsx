import React from 'react';
// API *************************************************
import RejectWorkOrderApi from '../../../api/WorkOrder/Reject';
import GetWorkOrderApi from '../../../api/WorkOrder/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon *********************************************
import RejectIcon from '@mui/icons-material/CancelOutlined';
// Formik & yup *****************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT *****************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters *****************************************

const RejectWorkOrderModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [workOrder, setWorkOrder] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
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
      "reason": values.description,
    }
    if (id) {
      //closed
      const closed = await RejectWorkOrderApi(token, id, body);
      if (closed.status === 200) {
        toast.SuccessNotify('دستورکار با موفقیت بازگزدانی شد');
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
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getWorkOrder();
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="rejectWorkorderForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={` رد دستورکار : ${workOrder?.title}`}
        subtitle="توضیحات خود را جهت رد درخواست کار وارد نمایید."
        icon={<RejectIcon />}
        submitText={"تایید "}
        formId={"rejectWorkorderForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`دلیل بازگردانی *`}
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
      </ModalLayout>
    </form>
  );
};
export default RejectWorkOrderModal;
