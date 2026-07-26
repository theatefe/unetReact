import React from 'react';
// API *************************************************
import GetOnePmApi from '../../../api/PmSchedule/GetOne';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
import {
  jalaliDate,
} from '../../../helpers/convertDate.helper';
// MUi Icon **************************************************
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import EventRoundedIcon from "@mui/icons-material/EventRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import PriorityHighRoundedIcon from "@mui/icons-material/PriorityHighRounded";
import PlayCircleRoundedIcon from "@mui/icons-material/PlayCircleRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
// UI ******************************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
import {
  Avatar,
  Box, Chip, Divider, Grid, Paper, Stack, Typography
} from '@mui/material';
// redux seters **********************************************

export type PMOrder = {
  title: string;
  description: string;
  assetName: string | null;
  priorityName: string;
  departmentName: string | null;
  pmNextDueDate: string | null;
  pmNextDueDateChanged: boolean;
  pmFrequencyType: number | null;
  pmFrequencyTypeName: string | null;
  frequencyInterval: number | null;
  pmMeterTypeId: string | null;
  pmMeterTypeName: string | null;
  pmMeterInterval: number | null;
  pmType: "calendar" | "runtime";
};

const InfoPmWorkOrderModal = (props) => {
  const {
    token, id, openModal, setOpenModal, list
  } = props;
  // HOOKS FORM **************************************************
  const [data, setData] = React.useState<PMOrder | null>(null);
  const [selectedTasks, setSelectedTasks] = React.useState([]);
  // HANDLE CLOSE **********************************************
  const handleCancel = () => {
    setOpenModal(false);
  };
  // GET Pm Schadule ***************************************
  const getPmSchedule = async () => {
    if (id) {
      try {
        const pmItem = await GetOnePmApi(token, id);
        if (pmItem.status === 200) {
          const object: PMOrder = {
            title: pmItem.data.title || "",
            description: pmItem.data.description || "",
            assetName: pmItem.data.assetName,
            priorityName: pmItem.data.prioretyCode,
            departmentName: pmItem.data.departmentName,
            pmNextDueDate: jalaliDate(pmItem.data.nextDueDate) || null,
            pmNextDueDateChanged: false,
            pmFrequencyType: pmItem.data.frequencyType,
            pmFrequencyTypeName: pmItem.data?.pmFrequencyTypeName || "",
            frequencyInterval: pmItem.data.frequencyInterval,
            pmMeterTypeId: pmItem.data.pmMeterTypeId,
            pmMeterTypeName: pmItem.data?.pmMeterTypeName || "",
            pmMeterInterval: pmItem.data.pmMeterInterval,
            pmType: pmItem.data.pmMeterTypeId == null ? "calendar" : "runtime",
          };
          setData(object);
          if (pmItem.data.tasks.length > 0) {
            const list = pmItem.data.tasks.map((task) => ({
              label: task.description,
              value: task.templateId,
            }));
            setSelectedTasks(list)
          }
        } else {
          toast.ErrorNotify(pmItem.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading pmItem:", error);
        setOpenModal(false);
      }
    }
  }
  // Detail Itms Component **********************************
  const InfoCard = ({ title, value, icon, color = "#2563EB" }) => (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,

        px: 2,
        py: 1.4,

        height: "100%",

        borderRadius: 2.5,

        bgcolor: "#FAFBFC",

        border: "1px solid #EEF2F7",

        transition: "all .25s",

        "&:hover": {
          bgcolor: "#fff",
          borderColor: "#D6E4FF",
          boxShadow: "0 4px 12px rgba(37,99,235,.08)",
          transform: "translateY(-1px)",
        },
      }}
    >
      <Avatar
        sx={{
          width: 34,
          height: 34,

          bgcolor: `${color}15`,
          color,

          flexShrink: 0,
        }}
      >
        {React.cloneElement(icon, {
          sx: { fontSize: 18 },
        })}
      </Avatar>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 11,
            color: "#94A3B8",
            mb: 0.3,
          }}
        >
          {title}
        </Typography>

        <Typography
          noWrap
          sx={{
            fontWeight: 700,
            fontSize: 14,
            color: "#1E293B",
          }}
        >
          {value || "-"}
        </Typography>
      </Box>
    </Box>
  );
  // USE EFFECT ***********************************************
  React.useEffect(() => {
    getPmSchedule();
  }, [id]);
  // RETURN **************************************************
  return (
    <ModalLayout
      open={openModal}
      loading={false}
      title={"جزئیات برنامه نگهداری پیشگیرانه"}
      subtitle="اطلاعات مربوط به برنامه را مشاهده نمایید."
      icon={<InfoRoundedIcon />}
      submitText={null}
      onClose={handleCancel}
    >
      <Grid container spacing={2}>
        {/* Header */}
          <Box
            sx={{
              p: 2,

              borderRadius: 3,

              bgcolor: "#FFFFFF",

              border: "1px solid #EEF2F7",

              transition: ".25s",

              "&:hover": {
                borderColor: "#D6E4FF",
                boxShadow: "0 6px 18px rgba(37,99,235,.08)",
              },
            }}
          >
            <Stack
              direction="row"
              spacing={2}
              alignItems="flex-start"
            >

              <Box flex={1}>
                <Typography
                  sx={{
                    fontSize: 17,
                    fontWeight: 700,
                    color: "#1E293B",
                    mb: .8,
                  }}
                >
                  {data?.title}
                </Typography>

                <Divider
                  sx={{
                    mb: 1.5,
                    borderColor: "#EEF2F7",
                  }}
                />

                <Box
                  sx={{
                    p: 1.5,

                    borderRadius: 2,

                    bgcolor: "#FAFBFC",

                    border: "1px dashed #E2E8F0",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#94A3B8",
                      mb: .5,
                    }}
                  >
                    توضیحات
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 13,
                      lineHeight: 1.9,
                      color: "#475569",
                    }}
                  >
                    {data?.description || "توضیحی برای این برنامه ثبت نشده است."}
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Box>

        {/* اطلاعات اصلی */}

        <Grid item xs={12}>
          <Divider className='my-1'>
            <Typography fontWeight={500}>
              اطلاعات اصلی
            </Typography>
          </Divider>
        </Grid>

        <Grid container spacing={1.5}>
          <Grid item xs={12} md={6}>
            <InfoCard
              title="تجهیز"
              value={data?.assetName}
              icon={<CategoryRoundedIcon />}
              color="#2563EB"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <InfoCard
              title="سطح اهمیت"
              value={data?.priorityName}
              icon={<PriorityHighRoundedIcon />}
              color="#F97316"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <InfoCard
              title="دپارتمان"
              value={data?.departmentName}
              icon={<ApartmentRoundedIcon />}
              color="#8B5CF6"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <InfoCard
              title="نوع برنامه"
              value={
                data?.pmType === "calendar"
                  ? "دوره تناوب"
                  : "کارکرد تجهیز"
              }
              icon={<AccountTreeRoundedIcon />}
              color="#10B981"
            />
          </Grid>
        </Grid>

        {/* اطلاعات زمانی */}

        <Grid item xs={12}>
          <Divider className='my-1'>
            <Typography fontWeight={500}>
              اطلاعات زمانبندی
            </Typography>
          </Divider>
        </Grid>
        {data?.pmType === "calendar" ? (
          <Grid container spacing={1.5}>
            <Grid item xs={12} md={4}>
              <InfoCard
                title="دوره تناوب"
                value={data?.pmFrequencyTypeName}
                icon={<PlayCircleRoundedIcon />}
                color="#2563EB"
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <InfoCard
                title="بازه تکرار"
                value={data?.frequencyInterval}
                icon={<VerifiedRoundedIcon />}
                color="#10B981"
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <InfoCard
                title="اولین اجرا"
                value={data?.pmNextDueDate}
                icon={<EventRoundedIcon />}
                color="#F59E0B"
              />
            </Grid>
          </Grid>
        ) : (
          <Grid container spacing={1.5}>
            <Grid item xs={12} md={6}>
              <InfoCard
                title="نوع کارکرد"
                value={data?.pmMeterTypeName}
                icon={<SpeedRoundedIcon />}
                color="#2563EB"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <InfoCard
                title="میزان کارکرد"
                value={data?.pmMeterInterval}
                icon={<InsightsRoundedIcon />}
                color="#8B5CF6"
              />
            </Grid>
          </Grid>
        )}
        <Grid item xs={12}>
          <Divider className='my-1'>
            <Typography fontWeight={500}>
              وظایف نگهداری
            </Typography>
          </Divider>
        </Grid>
        <Grid container spacing={1}>
          {selectedTasks?.map((task, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,

                  px: 1.5,
                  py: 1.1,

                  borderRadius: 2,

                  bgcolor: "#FAFBFC",

                  border: "1px solid #EEF2F7",

                  transition: "all .25s ease",

                  "&:hover": {
                    bgcolor: "#FFFFFF",
                    borderColor: "#D6E4FF",
                    boxShadow: "0 4px 12px rgba(37,99,235,.08)",
                    transform: "translateY(-1px)",
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 24,
                    height: 24,
                    fontSize: 11,
                    fontWeight: 700,

                    bgcolor: "#2563EB15",
                    color: "#2563EB",
                  }}
                >
                  {index + 1}
                </Avatar>

                <Typography
                  sx={{
                    flex: 1,
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#334155",
                  }}
                >
                  {task.label}
                </Typography>

                <PlayCircleRoundedIcon
                  sx={{
                    fontSize: 18,
                    color: "#94A3B8",
                  }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </ModalLayout>
  );
};
export default InfoPmWorkOrderModal;
