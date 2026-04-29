import React from 'react';

// API **************************************************
import GetAssetApi from '../../../api/Asset/GetOne';
import DowloadFileApi from '../../../api/Media/Download';
// TOAST *******************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Card from '@mui/material/Card';
import IconButton from '@mui/material/IconButton';
// MUi Icon **************************************************
import CancelIcon from '@mui/icons-material/Cancel';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';
// OTHER *******************************************************
import {
  jalaliDateWithTime,
} from '../../../helpers/convertDate.helper';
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
const DetailAssetModal = (props) => {
  const { token, id, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [data, setData] = React.useState(null);
  // GET Asset ********************************************
  const getAsset = async () => {
    if (id) {
      try {
        const asset = await GetAssetApi(token, id);
        if (asset.status === 200) {
          setData(asset.data);
        } else {
          toast.ErrorNotify(asset.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading asset:", error);
        setOpenModal(false);
      }
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setData(null);
    setOpenModal(false);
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
  // Fields Constructur *************************************
  const Row = ({ label, value }) => (
    <Box sx={{ mb: 1.5 }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" fontWeight={500}>
        {value || "-"}
      </Typography>
    </Box>
  );
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getAsset();
  }, [id]);
  // RETURN **************************************************
  return (
    <Modal open={openModal}>
      <Box sx={style} justifyContent="center" alignItems="center">

        {/* header */}
        <Typography variant="h6" fontWeight="bold">
          جزئیات تجهیز
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={2}>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              نام تجهیز
            </Typography>
            <Typography variant="body1">
              {data?.name}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              کد تجهیز
            </Typography>
            <Typography variant="body1">
              {data?.assetCode}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              دسته بندی
            </Typography>
            <Typography>
              {data?.assetCategory?.assetCategoryName}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              تجهیز والد
            </Typography>
            <Typography>
              {data?.parentAsset?.assetParentName || '-'}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              محل استقرار
            </Typography>
            <Typography>
              {data?.location?.assetLocationName}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              وضعیت تجهیز
            </Typography>
            <Typography>
              {data?.assetStatus?.assetLStatusName}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              شرکت سازنده
            </Typography>
            <Typography>
              {data?.manufacturer}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              مدل
            </Typography>
            <Typography>
              {data?.model}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              شماره سریال
            </Typography>
            <Typography>
              {data?.serialNumber}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              زمان راه اندازی
            </Typography>
            <Typography>
              {jalaliDateWithTime(data?.commissioningDate)}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">
              پایان وارانتی
            </Typography>
            <Typography>
              {jalaliDateWithTime(data?.warrantyExpiry)}
            </Typography>
          </Grid>
        </Grid>
        {/* مدیاها */}
        {data?.mediaFiles?.length > 0 && (
          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary">
              فایل‌های پیوست
            </Typography>
            <Box
              sx={{
                mt: 1,
                border: "1px solid #e0e0e0",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              {data?.mediaFiles.map((file, index) => (
                <Box
                  key={index}
                  sx={{
                    px: 2,
                    py: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom:
                      index !== data.mediaFiles.length - 1
                        ? "1px solid #e0e0e0"
                        : "none",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      maxWidth: "70%",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {file.fileName || file?.file?.name}
                  </Typography>

                  <Button
                    size="small"
                    variant="text"
                    onClick={() => handleDownload(file)}
                  >
                    دانلود
                  </Button>
                </Box>
              ))}
            </Box>
          </Grid>
        )}

        <Divider sx={{ my: 2 }} />

        <Grid
          item
          xs={12}
          display="flex"
          justifyContent="flex-end"
          alignItems="flex-end"
        >
          <Button
            variant="contained"
            endIcon={<CancelIcon />}
            color="error"
            onClick={handleCancel}
          >
            انصراف
          </Button>
        </Grid>
      </Box>
    </Modal>
  );
};
export default DetailAssetModal;
