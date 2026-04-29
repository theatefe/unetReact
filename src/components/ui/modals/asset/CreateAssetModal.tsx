import React from 'react';
// API *************************************************
import AssetUpdateApi from '../../../api/Asset/Update';
import AssetCreateApi from '../../../api/Asset/Add';
import GetAssetApi from '../../../api/Asset/GetOne';
import GetAllLocationsApi from '../../../api/Location/GetAll';
import GetStatusListApi from '../../../api/Asset/GetStatusList';
import GetAllAssetCategoriesApi from '../../../api/AssetCategoriy/GetAll';
import CreateMediaFileApi from '../../../api/Media/Add';
import DowloadFileApi from '../../../api/Media/Download';
import DeleteFileApi from '../../../api/Media/Delete';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import LoadingButton from '@mui/lab/LoadingButton';
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
import { styled } from '@mui/material/styles';
// MUi Icon **************************************************
import DownloadIcon from '@mui/icons-material/Download';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CancelIcon from '@mui/icons-material/Cancel';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';
// Formik & yup **********************************************
import { useFormik } from 'formik';
import * as Yup from 'yup';
// UI ******************************************************
import DatePickersInput from '../../formElement/DatePickerInput';
import { georgianDate, jalaliDate } from './../../../helpers/convertDate.helper';
import { ToInt } from './../../../helpers/NumberTools';
// redux seters **********************************************

// STYLE MODAL
const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});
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
  maxHeight: '97vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 2,
  borderRadius: 2,
};
const FileIcon = ({ fileName }) => {
  const ext = fileName?.split('.').pop().toLowerCase();

  const icons = {
    pdf: "📕",
    doc: "📘",
    docx: "📘",
    xls: "📗",
    xlsx: "📗",
    zip: "🗜️",
    rar: "🗜️",
    png: "🖼️",
    jpg: "🖼️",
    jpeg: "🖼️",
    mp4: "🎬",
    mp3: "🎵",
  };

  const icon = icons[ext] || "📄";

  return (
    <span style={{ fontSize: "32px" }}>
      {icon}
    </span>
  );
};

const CreateAssetModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list, assetList
  } = props;
  // HOOKS FORM **************************************************
  const [locations, setLocations] = React.useState([]);
  const [categories, setCategories] = React.useState([]);
  const [statusList, setStatusList] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  const [parents, setParents] = React.useState([]);
  const [commissioningDate, setCommissioningDate] = React.useState(null);
  const [warrantyExpiry, setWarrantyExpiry] = React.useState(null);
  const [selectedMedias, setSelectedMedias] = React.useState([]);
  const [assetMedias, setAssetMedias] = React.useState([]);
  // FORMIK *******************************************************
  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
      categoryId: "",
      parentAssetId: "",
      statusId: "",
      locationId: "",
      manufacturer: "",
      model: "",
      serialNumber: "",
      commissioningDate: "",
      commissioningDateChanged: false,
      warrantyExpiry: "",
      warrantyExpiryChanged: false,
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("نام تجهیز الزامی است"),
      code: Yup.string()
        .required("کد تجهیز الزامی است"),
      statusId: Yup.mixed()
        .required("انتخاب وضعیت تجهیز الزامی است"),
      locationId: Yup.string()
        .required("موقعیت استقرار تجهیز الزامی است"),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      setSending(true);
      submitForm(values);
      resetForm();
    },
  });
  // Handle upload image ************************************
  const uploadImages = async (assetId: string, userId: string) => {
    if (selectedMedias.length === 0) return;
    for (const item of selectedMedias) {
      const formData = new FormData();
      formData.append("file", item.file);
      formData.append("AssetId", assetId);
      formData.append("WorkOrderId", "");
      formData.append("UploadedById", userId);

      await CreateMediaFileApi(token, formData);
    }
  };
  // SUBMIT **************************************************
  const submitForm = async (values: any) => {
    setSending(true);
    const body = {
      "assetCode": values.code,
      "name": values.name,
      "locationId": values.locationId,
      "categoryId": values.categoryId,
      "parentAssetId": values.parentAssetId == 0 ? null : values.parentAssetId,
      "statusId": values.statusId,
      "manufacturer": values.manufacturer,
      "model": values.model,
      "serialNumber": values.serialNumber,
      "commissioningDate": values.commissioningDate ? georgianDate(ToInt(values.commissioningDate)) : commissioningDate,
      "warrantyExpiry": values.warrantyExpiry ? georgianDate(ToInt(values.warrantyExpiry)) : warrantyExpiry,
      "criticalityLevel": 0,
      "replacementValue": 0,
    }
    try {
      if (id) {
        //updated
        const updated = await AssetUpdateApi(token, id, body);
        if (updated.status === 200) {
          const assetId = updated.data.assetId;
          const userId = updated.data.userId;
          await uploadImages(assetId, userId);
          toast.SuccessNotify('اطلاعات تجهیز با موفقیت بروزرسانی شد');
          handleCancel();
          setSending(false);
          list()
        } else {
          toast.ErrorNotify(updated.data.error);
          setSending(false);
        }
      } else {
        // created
        const created = await AssetCreateApi(token, body);
        if (created.status === 200) {
          const assetId = created.data.assetId;
          const userId = created.data.userId;
          await uploadImages(assetId, userId);
          toast.SuccessNotify("تجهیز جدید با موفقیت ثبت شد");
          handleCancel();
          setSending(false);
          list();
        } else {
          toast.ErrorNotify(created.data.error);
          setSending(false);
        }
      }
    } catch (err) {
      toast.ErrorNotify("خطا در ثبت اطلاعات");
    }
  };
  // GET getAsset ********************************************
  const getAsset = async () => {
    if (id) {
      try {
        const asset = await GetAssetApi(token, id);
        if (asset.status === 200) {
          formik.setValues({
            name: asset.data.name || "",
            code: asset.data.assetCode || "",
            categoryId: asset.data.categoryId,
            parentAssetId: asset.data.parentAssetId === null ? 0 : asset.data.parentAssetId,
            statusId: asset.data.statusId,
            locationId: asset.data.locationId,
            manufacturer: asset.data.manufacturer,
            model: asset.data.model,
            serialNumber: asset.data.serialNumber,
            commissioningDate: asset.data.commissioningDate,
            commissioningDateChanged: false,
            warrantyExpiry: asset.data.warrantyExpiry,
            warrantyExpiryChanged: false,
          });
          setAssetMedias(asset.data.mediaFiles);
          setCommissioningDate(asset.data.commissioningDate);
          setWarrantyExpiry(asset.data.warrantyExpiry);
        } else {
          toast.ErrorNotify(asset.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading asset:", error);
        setOpenModal(false);
      }
    } else {
      formik.resetForm();
    }
  }
  // GET LOCATIONS ****************************************
  const getLocations = async () => {
    const locations = await GetAllLocationsApi(token);
    if (locations.status === 200) {
      const list = locations.data.map((item) => ({
        label: item.name + ' کد: ' + item.code,
        value: item.locationId,
      }))
      setLocations(list);
    }
  }
  // GET CATEGORIES **************************************
  const getcategories = async () => {
    const list = await GetAllAssetCategoriesApi(token);
    if (list.status === 200) {
      const statuses = list.data.map((item) => ({
        label: item.name,
        value: item.categoryId,
      }))
      setCategories(statuses);
    }
  }
  // GET STATUS LIST **************************************
  const getStatusList = async () => {
    const statusList = await GetStatusListApi(token);
    if (statusList.status === 200) {
      const list = statusList.data.map((item) => ({
        label: item.name,
        value: item.statusId,
      }))
      setStatusList(list);
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    formik.resetForm();
    setAssetMedias([]);
    setSelectedMedias([]);
    setOpenModal(false);
  };
  // GET PARENT LIST ****************************************
  const parentList = async () => {
    const parents = assetList && assetList.filter((item) => (item.parentAssetId == null));
    const result = parents && parents.map((item) => ({
      value: item.assetId, label: item.name, locationId: item.locationId,
    }));
    setParents([{ value: 0, label: "بدون والد" }, ...result]);
  }
  // HANDLE FILE CHANGE ***************************************
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);

    const newFiles = files.map((file: File) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setSelectedMedias((prev) => [...prev, ...newFiles]);
  };
  // HANDLE REMOVE FILE ***********************************
  const handleRemoveImage = async (media) => {
    if (media.mediaId) {
      try {
        await DeleteFileApi(token, media.mediaId);
      } catch (error) {
        console.error("خطا در حذف فایل از سرور:", error);
        return;
      }
    }
    setSelectedMedias((prev) =>
      prev.filter((m) => m !== media)
    );
  };
  // HANDLE DOWNLOAD FILE ***********************************
  const handleDownload = async (media) => {
    try {
      const response = await DowloadFileApi(token, media.mediaId);
      const blob = new Blob([response.data], { type: media.contentType || 'application/octet-stream' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", media.fileName || "downloaded_file");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("خطا در دانلود فایل:", error);
    }
  };
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getAsset();
    parentList();
    getLocations();
    getcategories();
    getStatusList();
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
            {id ? `ویرایش تجهیز ${formik.values.name}` : ` ثبت تجهیز جدید`}
          </Typography>
        </Grid>
        <hr />
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 12, sm: 12, md: 12 }}>
            <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`نام تجهیز *`}
                variant="outlined"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
                size="small"
              />
            </Grid>
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={categories}
                size="small"
                value={categories.find((option) => option.value === formik.values.categoryId) || null}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("categoryId", item ? item.value : "");
                }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    id="categoryId"
                    name="categoryId"
                    type="text"
                    {...params}
                    size="small"
                    label=" دسته بندی *"
                    error={formik.touched.categoryId && Boolean(formik.errors.categoryId)}
                    helperText={formik.touched.categoryId && typeof formik.errors.categoryId === 'string' ? formik.errors.categoryId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`کد اختصاصی *`}
                variant="outlined"
                name="code"
                value={formik.values.code}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.code && Boolean(formik.errors.code)}
                helperText={formik.touched.code && formik.errors.code}
                size="small"
              />
            </Grid>
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={parents}
                size="small"
                value={parents.find((option) => option.value === formik.values.parentAssetId) || null}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  if (item) {
                    formik.setFieldValue("parentAssetId", item.value);
                    formik.setFieldValue("locationId", item.locationId);
                  } else {
                    formik.setFieldValue("parentAssetId", "");
                    formik.setFieldValue("locationId", "");
                  }
                }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    id="parentAssetId"
                    name="parentAssetId"
                    type="text"
                    {...params}
                    size="small"
                    label=" تجهیز والد *"
                    error={formik.touched.parentAssetId && Boolean(formik.errors.parentAssetId)}
                    helperText={formik.touched.parentAssetId && typeof formik.errors.parentAssetId === 'string' ? formik.errors.parentAssetId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={6} md={6} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={locations}
                size="small"
                value={locations.find((option) => option.value === formik.values.locationId) || null}
                disabled={Boolean(formik.values.parentAssetId)}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("locationId", item ? item.value : "");
                }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    id="locationId"
                    name="locationId"
                    type="text"
                    {...params}
                    size="small"
                    label=" محل استقرار *"
                    error={formik.touched.locationId && Boolean(formik.errors.locationId)}
                    helperText={formik.touched.locationId && typeof formik.errors.locationId === 'string' ? formik.errors.locationId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={4} md={4} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`شرکت سازنده `}
                variant="outlined"
                name="manufacturer"
                value={formik.values.manufacturer}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.manufacturer && Boolean(formik.errors.manufacturer)}
                helperText={formik.touched.manufacturer && formik.errors.manufacturer}
                size="small"
              />
            </Grid>
            <Grid item xs={4} md={4} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`مدل `}
                variant="outlined"
                name="model"
                value={formik.values.model}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.model && Boolean(formik.errors.model)}
                helperText={formik.touched.model && formik.errors.model}
                size="small"
              />
            </Grid>
            <Grid item xs={4} md={4} sx={{ mx: 'auto' }}>
              <TextField
                fullWidth
                label={`شماره سریال `}
                variant="outlined"
                name="serialNumber"
                value={formik.values.serialNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.serialNumber && Boolean(formik.errors.serialNumber)}
                helperText={formik.touched.serialNumber && formik.errors.serialNumber}
                size="small"
              />
            </Grid>
            <Grid item xs={4} md={4} sx={{ mx: 'auto' }}>
              <DatePickersInput
                setSelectedDate={(date: Date) => {
                  formik.setFieldValue("commissioningDate", date);
                  formik.setFieldValue("commissioningDateChange", true);
                }}
                selectedDate={formik.values.commissioningDate}
                fullWidth
                label={`زمان راه‌اندازی `}
              />
              {formik.touched.commissioningDate && typeof formik.errors.commissioningDate === 'string' && (
                <div style={{ color: "red", fontSize: 10, marginTop: 4 }}>
                  {formik.errors.commissioningDate}
                </div>
              )}
            </Grid>
            <Grid item xs={4} md={4} sx={{ mx: 'auto' }}>
              <Autocomplete
                disablePortal
                fullWidth
                options={statusList}
                size="small"
                value={statusList.find((option) => option.value === formik.values.statusId) || null}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                onChange={(event, item) => {
                  formik.setFieldValue("statusId", item ? item.value : "");
                }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    id="statusId"
                    name="statusId"
                    type="text"
                    {...params}
                    size="small"
                    label="وضعیت تجهیز *"
                    error={formik.touched.statusId && Boolean(formik.errors.statusId)}
                    helperText={formik.touched.statusId && typeof formik.errors.statusId === 'string' ? formik.errors.statusId : undefined}
                  />
                )}
              />
            </Grid>
            <Grid item xs={4} md={4} sx={{ mx: 'auto' }}>
              <DatePickersInput
                setSelectedDate={(date: Date) => {
                  formik.setFieldValue("warrantyExpiry", date);
                  formik.setFieldValue("warrantyExpiryChange", true);
                }}
                selectedDate={formik.values.warrantyExpiry}
                fullWidth
                label={`زمان پایان وارانتی `}
              />
              {formik.touched.warrantyExpiry && typeof formik.errors.warrantyExpiry === 'string' && (
                <div style={{ color: "red", fontSize: 10, marginTop: 4 }}>
                  {formik.errors.warrantyExpiry}
                </div>
              )}
            </Grid>
          </Grid>
          <Grid item xs={3} md={3} sx={{ mx: 'auto' }} className='my-3'>
            <Grid item xs={12} md={12} sx={{ mx: 'auto' }}>
              <Button
                component="label"
                variant="outlined"
                startIcon={<CloudUploadIcon />}
                fullWidth
              >
                انتخاب فایل تجهیز ...
                <VisuallyHiddenInput
                  type="file"
                  multiple
                  onChange={(e) => handleFileChange(e)}
                />
              </Button>
            </Grid>
            <Grid container spacing={2} className='mt-1 mx-2'>
              {assetMedias.length > 0 && assetMedias?.map((item, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
                    variant="outlined"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      px: 2,
                      py: 1.5,
                      borderRadius: 2,
                      backgroundColor: '#fafafa',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                      transition: 'all 0.2s ease-in-out',
                      '&:hover': {
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        transform: 'translateY(-3px)',
                        backgroundColor: '#fff',
                      },
                    }}
                  >
                    {/* آیکون فایل */}
                    <Box sx={{ fontSize: 36, opacity: 0.9 }}>
                      <FileIcon fileName={item.fileName || item.file?.name} />
                    </Box>

                    {/* اطلاعات فایل */}
                    <Box sx={{ flexGrow: 1, mx: 1 }}>
                      <Typography
                        variant="subtitle2"
                        noWrap
                        sx={{ fontWeight: 500, fontSize: 12 }}
                      >
                        {item.fileName || item.file?.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: 'text.secondary', fontSize: 12 }}
                      >
                        {item.contentType || item.file?.type}
                      </Typography>
                    </Box>

                    {/* اکشن‌ها */}
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleDownload(item)}
                      >
                        <DownloadIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleRemoveImage(item)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Card>
                </Grid>
              ))}
              {selectedMedias?.map((item, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
                    variant="outlined"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      px: 2,
                      py: 1.5,
                      borderRadius: 2,
                      backgroundColor: '#fafafa',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                      transition: 'all 0.2s ease-in-out',
                      '&:hover': {
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        transform: 'translateY(-3px)',
                        backgroundColor: '#fff',
                      },
                    }}
                  >
                    {/* آیکون فایل */}
                    <Box sx={{ fontSize: 36, opacity: 0.9 }}>
                      <FileIcon fileName={item.fileName || item.file?.name} />
                    </Box>

                    {/* اطلاعات فایل */}
                    <Box sx={{ flexGrow: 1, mx: 1 }}>
                      <Typography
                        variant="subtitle2"
                        noWrap
                        sx={{ fontWeight: 500, fontSize: 12 }}
                      >
                        {item.fileName || item.file?.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: 'text.secondary', fontSize: 12 }}
                      >
                        {item.contentType || item.file?.type}
                      </Typography>
                    </Box>

                    {/* اکشن‌ها */}
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleDownload(item)}
                      >
                        <DownloadIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleRemoveImage(item)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Card>
                </Grid>
              ))}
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
export default CreateAssetModal;
