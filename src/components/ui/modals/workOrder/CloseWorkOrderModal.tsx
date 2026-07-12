import React from 'react';
// API *************************************************
import CloseWorkOrderApi from '../../../api/WorkOrder/Close';
import GetWorkOrderApi from '../../../api/WorkOrder/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
// MUi Icon **************************************************
import CloseIcon from '@mui/icons-material/CloseRounded';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Chip, Divider, Slider } from '@mui/material';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const CloseWorkOrderModal = (props) => {
  const { token, id, openModal, setOpenModal, list } = props;
  // HOOKS FORM **************************************************
  const [workOrder, setWorkOrder] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      quality: 80,
      speed: 80,
      cooperation: 80,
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
  // AVRAGE SCORE *****************************************
  const averageScore = Math.round(
    (
      formik.values.quality +
      formik.values.speed +
      formik.values.cooperation
    ) / 3
  );
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    formik.resetForm();
    setOpenModal(false);
  };
  // SUBMIT **************************************************
  const submitForm = async (values) => {
    const body = {
      "comment": values.description,
      "score": averageScore,
    }
    if (id) {
      //closed
      const closed = await CloseWorkOrderApi(token, id, body);
      if (closed.status === 200) {
        toast.SuccessNotify('ارزیابی دستورکار با موفقیت ثبت شد');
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
    <form id="submitForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={"بستن دستور کار"}
        subtitle="اطلاعات مرتبط با بستن درخواست کار را وارد نمایید."
        icon={<CloseIcon />}
        submitText={
          id
            ? "ویرایش درخواست"
            : "ثبت درخواست"
        }
        
        onClose={handleCancel}
      >
        <Grid container spacing={2}>
          {/* کیفیت */}
          <Grid item xs={12}>
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "#b5a6c91f",
              }}
            >
              <Typography variant="body2" fontWeight={600}>
                کیفیت انجام کار
              </Typography>

              <Slider
                value={formik.values.quality}
                min={1}
                max={100}
                valueLabelDisplay="auto"
                onChange={(e, value) =>
                  formik.setFieldValue("quality", value)
                }
                sx={{
                  height: 7.3,

                  "& .MuiSlider-track": {
                    background:
                      "linear-gradient(90deg, #4c52b2 0%, #3f3f8c 100%)",
                    border: "none",
                  },

                  "& .MuiSlider-thumb": {
                    width: 16,
                    height: 16,
                    backgroundColor: "#3f3f8c",
                    border: "2px solid #3f3f8c",

                    "&:hover": {
                      boxShadow: "0 0 0 8px rgba(76,82,178,0.15)",
                    },
                  },

                  "& .MuiSlider-rail": {
                    backgroundColor: "#e5e7eb",
                    opacity: 1,
                  },
                }}
              />
            </Box>
          </Grid>

          {/* سرعت */}
          <Grid item xs={12}>
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "#b5a6c91f",
              }}
            >
              <Typography variant="body2" fontWeight={600}>
                سرعت انجام کار
              </Typography>

              <Slider
                value={formik.values.speed}
                min={1}
                max={100}
                valueLabelDisplay="auto"
                onChange={(e, value) =>
                  formik.setFieldValue("speed", value)
                }
                sx={{
                  height: 7.3,

                  "& .MuiSlider-track": {
                    background:
                      "linear-gradient(90deg, #4c52b2 0%, #3f3f8c 100%)",
                    border: "none",
                  },

                  "& .MuiSlider-thumb": {
                    width: 16,
                    height: 16,
                    backgroundColor: "#3f3f8c",
                    border: "2px solid #3f3f8c",

                    "&:hover": {
                      boxShadow: "0 0 0 8px rgba(76,82,178,0.15)",
                    },
                  },

                  "& .MuiSlider-rail": {
                    backgroundColor: "#e5e7eb",
                    opacity: 1,
                  },
                }}
              />
            </Box>
          </Grid>

          {/* همکاری */}
          <Grid item xs={12}>
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "#b5a6c91f",
              }}
            >
              <Typography variant="body2" fontWeight={600}>
                همکاری و پاسخگویی
              </Typography>

              <Slider
                value={formik.values.cooperation}
                min={1}
                max={100}
                valueLabelDisplay="auto"
                onChange={(e, value) =>
                  formik.setFieldValue("cooperation", value)
                }
                sx={{
                  height: 7.3,

                  "& .MuiSlider-track": {
                    background:
                      "linear-gradient(90deg, #4c52b2 0%, #3f3f8c 100%)",
                    border: "none",
                  },

                  "& .MuiSlider-thumb": {
                    width: 16,
                    height: 16,
                    backgroundColor: "#3f3f8c",
                    border: "2px solid #3f3f8c",

                    "&:hover": {
                      boxShadow: "0 0 0 8px rgba(76,82,178,0.15)",
                    },
                  },

                  "& .MuiSlider-rail": {
                    backgroundColor: "#e5e7eb",
                    opacity: 1,
                  },
                }}
              />
            </Box>
          </Grid>

          {/* امتیاز نهایی */}
          <Grid item xs={12}>
            <Divider />
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 2,
              }}
            >
              <Typography fontWeight={700}>
                امتیاز نهایی
              </Typography>

              <Chip
                label={`${averageScore} از 100`}
                color={
                  averageScore >= 85
                    ? "success"
                    : averageScore >= 70
                      ? "primary"
                      : averageScore >= 40
                        ? "warning"
                        : "error"
                }
                sx={{
                  fontWeight: 700,
                  fontSize: "1rem",
                }}
              />
            </Box>
          </Grid>
          {/* توضیحات */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="توضیحات و پیشنهادات"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
            />
          </Grid>
        </Grid>

      </ModalLayout>
    </form>
  );
};
export default CloseWorkOrderModal;
