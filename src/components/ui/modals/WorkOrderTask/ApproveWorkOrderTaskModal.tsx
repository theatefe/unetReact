import React from 'react';
// API *************************************************
import UpdateStatusWorkOrderTaskApi from '../../../api/WorkOrderTask/UpdateStatus';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import AssignmentTurnedInRoundedIcon from '@mui/icons-material/AssignmentTurnedInRounded';
// Formik & yup **********************************************
import { useFormik } from 'formik';
// MODAL LAYOUT **********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const ApproveWorkOrderTaskModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **********************************************
  const [sending, setSending] = React.useState(false);
  // FORMIK **************************************************
  const formik = useFormik({
    initialValues: {
      actualCost:"",
    },
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // HANDLE CLOSE ********************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "taskStatusCode": "Done",
      "actualCost": values.actualCost,
    }
    if (id) {
      const updated = await UpdateStatusWorkOrderTaskApi(token, id, body);
      if (updated.status === 200) {
        toast.SuccessNotify('وظیفه موردنظر با موفقیت تکمیل شد');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(updated.data);
        handleCancel();
        setSending(false);
      }
    };
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
  }, [id]);
  // RETURN **************************************************
  return (
    <form id="approveWorkorderTask" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={`تکمیل و اتمام وظیفه`}
        subtitle="اطلاعات خواسته شده را جهت  اتمام وظیفه وارد نمایید."
        icon={<AssignmentTurnedInRoundedIcon />}
        submitText={"ثبت و اتمام وظیفه "}
        formId={"approveWorkorderTask"}
        onClose={handleCancel}
      >
        <Grid container columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
            <TextField
              fullWidth
              label={`میزان هزینه واقعی *`}
              variant="outlined"
              type='number'
              name="actualCost"
              value={formik.values.actualCost}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.actualCost && Boolean(formik.errors.actualCost)}
              helperText={formik.touched.actualCost && formik.errors.actualCost}
              size="small"
            />
          </Grid>
        </Grid>
      </ModalLayout>
    </form>
  );
};
export default ApproveWorkOrderTaskModal;
