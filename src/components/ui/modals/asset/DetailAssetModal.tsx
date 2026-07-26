import React from 'react';
// API **************************************************
import GetAssetApi from '../../../api/Asset/GetOne';
import DowloadFileApi from '../../../api/Media/Download';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Divider from '@mui/material/Divider';
// MUi Icon **************************************************
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import EventRoundedIcon from "@mui/icons-material/EventRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import PriorityHighRoundedIcon from "@mui/icons-material/PriorityHighRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import PaidRoundedIcon from "@mui/icons-material/PaidRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PlayCircleRoundedIcon from "@mui/icons-material/PlayCircleRounded";
import QrCode2RoundedIcon from "@mui/icons-material/QrCode2Rounded";
// OTHER *******************************************************
import {
  jalaliDateWithTime,
} from '../../../helpers/convertDate.helper';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
import { Avatar, Chip, IconButton, Paper, Stack } from '@mui/material';
// redux seters ************************************************

const DetailAssetModal = (props) => {
  const { list, token, id, openModal, setOpenModal } = props;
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
  // Detail Itms Component **********************************
  const DetailItem = ({ title, value, icon }) => (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        height: "100%",
        borderRadius: 3,
        border: "1px solid #EEF2F7",
        bgcolor: "#FCFCFD",
        transition: ".25s",

        "&:hover": {
          borderColor: "#D6DAF5",
          transform: "translateY(-2px)",
        },
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Avatar
          sx={{
            width: 36,
            height: 36,
            bgcolor: "#EEF2FF",
            color: "#4C52B2",
          }}
        >
          {icon}
        </Avatar>

        <Box>
          <Typography
            variant="caption"
            sx={{
              color: "#bbbbbb",
              display: "block",
            }}
          >
            {title}
          </Typography>

          <Typography
            fontWeight={500}
            sx={{
              mt: .3,
            }}
          >
            {value || "-"}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getAsset();
  }, [id]);
  // RETURN **************************************************
  return (
    <ModalLayout
      open={openModal}
      loading={false}
      title={"جزئیات تجهیز"}
      subtitle="اطلاعات تجهیز را مشاهده نمایید."
      icon={<InfoRoundedIcon />}
      submitText={null}
      onClose={handleCancel}
    >
      <Grid container spacing={2}>
        {/* Header */}
        <Grid item xs={12}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 3,
              background: "linear-gradient(135deg,#F7F8FF,#FFFFFF)",
              border: "1px solid #E8ECFF",
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={1}
            >
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  {data?.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  mt={0.5}
                >
                  کد تجهیز : {data?.assetCode || "-"}
                </Typography>
              </Box>

              <Chip
                label={data?.statusName || "-"}
                color="success"
                sx={{ fontWeight: 700 }}
              />
            </Stack>
          </Paper>
        </Grid>

        {/* اطلاعات اصلی */}

        <Grid item xs={12}>
          <Divider>
            <Typography fontWeight={500}>
              اطلاعات اصلی
            </Typography>
          </Divider>
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="دسته‌بندی"
            value={data?.assetCategory?.assetCategoryName}
            icon={<CategoryRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="سطح اهمیت"
            value={
              ["کم", "متوسط", "زیاد"][data?.criticalityLevel] ??
              "-"
            }
            icon={<PriorityHighRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="دپارتمان"
            value={data?.departmentName}
            icon={<ApartmentRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="محل استقرار"
            value={data?.location?.assetLocationName}
            icon={<PlaceRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="تجهیز والد"
            value={data?.parentAsset?.assetParentName}
            icon={<AccountTreeRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="کلاس خرابی"
            value={data?.failureClassName}
            icon={<WarningAmberRoundedIcon fontSize="small" />}
          />
        </Grid>

        {/* مشخصات فنی */}

        <Grid item xs={12}>
          <Divider >
            <Typography fontWeight={500}>
              مشخصات فنی
            </Typography>
          </Divider>
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="شرکت سازنده"
            value={data?.manufacturer}
            icon={<BusinessRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="مدل"
            value={data?.model}
            icon={<SettingsRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="شماره سریال"
            value={data?.serialNumber}
            icon={<QrCode2RoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="ارزش جایگزینی"
            value={
              data?.replacementValue
                ? `${data.replacementValue.toLocaleString()} ریال`
                : "-"
            }
            icon={<PaidRoundedIcon fontSize="small" />}
          />
        </Grid>

        {/* اطلاعات زمانی */}

        <Grid item xs={12}>
          <Divider>
            <Typography fontWeight={500}>
              اطلاعات زمانی
            </Typography>
          </Divider>
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="زمان راه‌اندازی"
            value={
              data?.commissioningDate
                ? jalaliDateWithTime(data?.commissioningDate)
                : "-"
            }
            icon={<PlayCircleRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="پایان گارانتی"
            value={
              data?.warrantyExpiry
                ? jalaliDateWithTime(data?.warrantyExpiry)
                : "-"
            }
            icon={<VerifiedRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="تاریخ ایجاد"
            value={jalaliDateWithTime(data?.createdAt)}
            icon={<EventRoundedIcon fontSize="small" />}
          />
        </Grid>

        <Grid item xs={6}>
          <DetailItem
            title="ایجادکننده"
            value={`${data?.createdByName || ""} ${data?.createdByFamily || ""}`}
            icon={<PersonRoundedIcon fontSize="small" />}
          />
        </Grid>
      </Grid>
      {/* مدیاها */}
      {data?.mediaFiles?.length > 0 && (
        <Box mt={3}>
          <Typography
            fontWeight={700}
            mb={1.5}
          >
            فایل‌های پیوست
          </Typography>

          <Stack spacing={1}>
            {data.mediaFiles.map((file, index) => (
              <Paper
                key={index}
                elevation={0}
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  border: "1px solid #EEF2F7",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                >
                  <InsertDriveFileRoundedIcon
                    color="primary"
                  />

                  <Typography>
                    {file.fileName}
                  </Typography>
                </Stack>

                <IconButton
                  onClick={() => handleDownload(file)}
                >
                  <DownloadRoundedIcon />
                </IconButton>
              </Paper>
            ))}
          </Stack>
        </Box>
      )}
    </ModalLayout>
  );
};
export default DetailAssetModal;
