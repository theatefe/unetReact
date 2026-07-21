import React from 'react';
// API *************************************************
import ReturnWorkOrderApi from '../../../api/WorkOrder/Return';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import ReturnIcon from '@mui/icons-material/ArrowBack';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT *****************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters *****************************************

const ReturnWorkOrderModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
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
      "workOrderId":id,
      "comment": values.description,
    }
    if (id) {
      //closed
      const returned = await ReturnWorkOrderApi(token, id, body);
      if (returned.status === 200) {
        toast.SuccessNotify('دستورکار با موفقیت به مدیر دپارتمان بازگشت ');
        handleCancel();
        setSending(false);
        list()
      } else {
        toast.ErrorNotify(returned.data);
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
      <form id="returnWorkorderForm" onSubmit={formik.handleSubmit}>
        <ModalLayout
          open={openModal}
          loading={sending}
          title={` ارجاع دستورکار به مدیر`}
          subtitle="اطلاعات خواسته شده را جهت  بازگشت درخواست کار وارد نمایید."
          icon={<ReturnIcon />}
          submitText={"تایید "}
          formId={"returnWorkorderForm"}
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
export default ReturnWorkOrderModal;
