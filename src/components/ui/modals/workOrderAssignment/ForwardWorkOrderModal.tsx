import React from 'react';
// API *************************************************
import ForwardWorkOrderApi from '../../../api/WorkOrder/Forward';
import GetDepartmentByIdApi from '../../../api/Department/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
// MUi Icon **************************************************
import ForwardIcon from '@mui/icons-material/Forward';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// MODAL LAYOUT **********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// redux seters **********************************************

const ForwardWorkOrderModal = (props) => {
  const {
    token, id, departmentId, openModal, setOpenModal, list
  } = props;
  // HOOKS FORM **************************************************
  const [sending, setSending] = React.useState(false);
  const [departments, setDepartments] = React.useState([]);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      departmentId: "",
      description: "",
    },
    validationSchema: Yup.object({
      departmentId: Yup.string()
        .required("انتخاب دپارتمان الزامی است"),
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
      "childDepartmentId": values.departmentId,
      "comment": values.description,
    }
    if (id) {
      //closed
      const closed = await ForwardWorkOrderApi(token, id, body);
      if (closed.status === 200) {
        toast.SuccessNotify('دستورکار با موفقیت هدایت شد');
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
  // GET Childs Departments *********************************
  const getchildsDepartments = async () => {
    try {
      const childs = await GetDepartmentByIdApi(token, departmentId);
      if (childs.status === 200) {
        const list = childs.data.childDepartment.map((item) => ({
          label: item.fullName,
          value: item.id,
        }))
        setDepartments(list);
      } else {
        toast.ErrorNotify(childs.data.error);
        setOpenModal(false);
      }
    } catch (error) {
      console.error("Error loading childs:", error);
      setOpenModal(false);
    }
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    if (departmentId) {
      getchildsDepartments();
    }
  }, []);
  // RETURN **************************************************
  return (
    <form id="forwardWorkorderForm" onSubmit={formik.handleSubmit}>
      <ModalLayout
        open={openModal}
        loading={sending}
        title={` هدایت دستورکار به دپارتمان`}
        subtitle="اطلاعات خواسته شده را جهت  ارجاع درخواست کار وارد نمایید."
        icon={<ForwardIcon />}
        submitText={"ارجاع "}
        formId={"forwardWorkorderForm"}
        onClose={handleCancel}
      >
        <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
          <Grid item xs={12} md={6} sx={{ mx: 'auto' }}>
            <Autocomplete
              disablePortal={false}
              fullWidth
              options={departments}
              noOptionsText="زیرمجموعه‌ای برای دپارتمان وجود ندارد."
              size="small"
              value={departments.find((option) => option.value === formik.values.departmentId) || null}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              onChange={(event, item) => {
                formik.setFieldValue("departmentId", item ? item.value : "");
              }}
              renderInput={(params) => (
                <TextField
                  fullWidth
                  id="departmentId"
                  name="departmentId"
                  type="text"
                  {...params}
                  size="small"
                  label="انتخاب دپارتمان "
                  error={formik.touched.departmentId && Boolean(formik.errors.departmentId)}
                  helperText={formik.touched.departmentId && typeof formik.errors.departmentId === 'string' ? formik.errors.departmentId : undefined}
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
      </ModalLayout>
    </form>
  );
};
export default ForwardWorkOrderModal;
