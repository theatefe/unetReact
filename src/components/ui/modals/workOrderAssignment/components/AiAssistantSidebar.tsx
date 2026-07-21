import React from 'react';
// API *********************************************
/* *************************************************/
// MUI *********************************************
/* *************************************************/
import {
  Box,
  Typography,
  ChipProps,
  IconButton,
  Card,
  CardContent,
  Stack,
  Button,
  Chip,
  Alert,
  LinearProgress,
  Divider,
  Paper
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import EngineeringRoundedIcon from '@mui/icons-material/EngineeringRounded';
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

interface RecommendedObject {
  id: string;
  name: string;
}

//  COMPONENT //
const AiAssistantComponent = (props: any) => {
  const {
    open,
    setOpen,
    analyzeSummary,
    analyzeClass,
    analyzeTasks
  } = props;
  // HOOKS FORM *************************************
  const [recomendedClass, setRecomendedClass] =
    React.useState<RecommendedObject>({} as RecommendedObject);
  const [recomendedTasks, setRecomendedTasks] = React.useState<RecommendedObject[]>([]);
  /* ************************************************/
  // FORMIK *****************************************
  /* ************************************************/
  const onClose = () => {
    setOpen((prev) => !prev);
  };
  // USE EFFECT **************************************
  /* ************************************************/
  React.useEffect(() => {
    if (!analyzeTasks) {
      setRecomendedTasks([]);
    } else {
      setRecomendedTasks(
        analyzeTasks.recommendedTaskIds?.map((id, index) => ({
          id,
          name: analyzeTasks.recommendedTaskNames?.[index] ?? "",
        })) ?? []
      );
    }
    if (!analyzeClass) {
      setRecomendedClass({} as RecommendedObject);
    } else {
      setRecomendedClass({
        id: analyzeClass.failureClassId,
        name: analyzeClass.failureClassName,
      });
    }
  }, [analyzeTasks, analyzeClass]);
  // RETURN ****************************************
  const getChipColor = (confidence) => {
    const percent = confidence * 100;
    if (percent >= 90) return "success";
    if (percent >= 60) return "info";
    if (percent >= 40) return "warning";
    return "error";
  };
  /* ***********************************************/
  return (
    <Box
      sx={{
        mr: 1,
        width: open ? 380 : 0,
        opacity: open ? 1 : 0,
        overflow: "hidden",
        transition: "all .35s ease",
        borderLeft: open ? "1px solid #ececec" : "none",
        background:
          "linear-gradient(135deg, #fbf8fff1 0%, #ebe6f8f4 40%, #e7e3f5ee 100%)",
        borderRadius: "12px",
        display: "flex",
        flexDirection: "column",
        boxShadow: open ? "-8px 0 30px rgba(0,0,0,.05)" : "none",
      }}
    >
      {/* Header */}

      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
          }}
        >
          <Typography
            fontWeight={700}
            color="#4c52b2"
            fontSize={16}
          >
            ✨ دستیار هوشمند
          </Typography>

          <Typography
            variant="subtitle2"
            color="text.secondary"
            sx={{ mt: 0.3 }}
          >
            پیشنهادهای هوشمند بر اساس تحلیل اطلاعات
          </Typography>
        </Box>

        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Box
        sx={{
          px: 2,
          py: 0,
          display: "flex",
          flexDirection: "column",
          gap: 1,
          overflowY: "auto",
        }}
      >
        {analyzeSummary ? (<>
          {/* ====================== آنالیز درخواست ====================== */}
          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              border: "1px solid #E7EAF7",
              background:
                "linear-gradient(180deg,#ffffff 0%,#F8F9FF 100%)",
              overflow: "hidden",
            }}
          >
            <CardContent>

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>

                  <Chip
                    icon={<AutoAwesomeRoundedIcon />}
                    label="تحلیل درخواست توسط هوش مصنوعی"
                    size="small"
                    sx={{
                      bgcolor: "#EEF2FF",
                      color: "#4C52B2",
                      fontWeight: 700,
                      mr: 1,
                    }}
                  />
                </Box>

                <Chip
                  size="small"
                  color={getChipColor(analyzeSummary?.confidence)}
                  label={analyzeSummary?.confidence * 100 + '%'}
                  variant='outlined'
                  sx={{ fontWeight: 600 }}
                />

              </Stack>

              <LinearProgress
                variant="buffer"
                valueBuffer={100}
                value={analyzeSummary?.confidence * 100}
                sx={{
                  mt: 2,
                  height: 5,
                  borderRadius: 5,
                }}
              />

              <Box
                sx={{
                  mt: 1,
                  textAlign: "center",
                }}
              >
                <Typography
                  fontWeight={600}
                  fontSize={14}
                  mt={1}
                >
                  {analyzeSummary?.summary}
                </Typography>
              </Box>
              {analyzeSummary &&
                analyzeSummary.keywords ?
                (
                  <>
                    <Divider sx={{ my: 1 }} />
                    <Typography
                      variant="overline"
                      color="text.secondary"
                    >
                      کلمات کلیدی استخراج شده
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={1}
                      flexWrap="wrap"
                      useFlexGap
                    >
                      {analyzeSummary &&
                        analyzeSummary.keywords
                          ?.slice(0, 4)
                          .map((item, index) => (
                            <Chip key={index} label={item} size="small" />
                          ))}
                    </Stack>
                  </>) : (<></>)}
            </CardContent>
          </Card>
          {/* ====================== کلاس خرابی ====================== */}

          <Card
            elevation={0}
            sx={{
              borderRadius: 3,
              border: "1px solid #E6E8F2",
              bgcolor: "#fff",
              transition: ".2s",
              "&:hover": {
                boxShadow: "0 6px 18px rgba(76,82,178,.08)",
                transform: "translateY(-2px)",
              },
            }}
          >
            <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
              {/* Header */}
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  <EngineeringRoundedIcon
                    sx={{ color: "#5b5fc7", fontSize: 22 }}
                  />

                  <Typography
                    fontWeight={700}
                    fontSize={14}
                    color="#4c52b2"
                  >
                    خرابی پیشنهادی
                  </Typography>
                </Stack>
                {recomendedClass.name !== null ?
                  (<>
                    <Chip
                      size="small"
                      color={getChipColor(analyzeClass?.confidence)}
                      label={analyzeClass?.confidence * 100 + '%'}
                      sx={{ fontWeight: 600 }}
                      variant='outlined'
                    />
                  </>) : (<></>)}
              </Stack>

              {recomendedClass.name !== null ? (
                <>
                  <Box
                    sx={{
                      mt: 1,
                      textAlign: "start",
                    }}
                  >
                    <Typography
                      fontWeight={600}
                      fontSize={14}
                      mt={1}
                    >
                      {recomendedClass.name}
                    </Typography>
                  </Box>
                  <Typography
                    mt={0.5}
                    fontSize={12}
                    color="text.secondary"
                  >
                    براساس تحلیل متن توضیحات و سوابق مشابه
                  </Typography>
                </>
              ) : (
                <Typography
                  fontSize={13}
                  mt={1}
                  color="text.secondary"
                >
                  در حال حاضر پیشنهادی برای کلاس خرابی در دسترس نیست.
                </Typography>
              )}
              {/* Actions */}
              {recomendedClass.name !== null ? (
                <>
                  <Divider sx={{ my: 1.5 }} />
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      fullWidth
                    >
                      اعمال
                    </Button>
                  </Stack>
                </>
              ) : (<></>)}
            </CardContent>
          </Card>
          {/* ====================== کد خرابی ====================== */}

          <Card
            elevation={0}
            sx={{
              borderRadius: 3,
              border: "1px solid #E6E8F2",
              bgcolor: "#fff",
              transition: ".2s",
              "&:hover": {
                boxShadow: "0 6px 18px rgba(76,82,178,.08)",
              },
            }}
          >
            <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
              {/* Header */}
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  <ChecklistRoundedIcon
                    sx={{ color: "#4c52b2", fontSize: 22 }}
                  />

                  <Typography
                    fontWeight={700}
                    fontSize={14}
                    color="#4c52b2"
                  >
                    وظایف پیشنهادی
                  </Typography>
                </Stack>
                {recomendedTasks.length > 0 ? (<>
                  <Chip
                    size="small"
                    color={getChipColor(analyzeTasks?.confidence)}
                    label={analyzeTasks?.confidence * 100 + '%'}
                    variant='outlined'
                    sx={{ fontWeight: 600 }}
                  /></>) : (<></>)}
              </Stack>

              {recomendedTasks.length > 0 ? (<>
                <Typography
                  mt={1}
                  fontSize={12}
                  color="text.secondary"
                >
                  براساس تحلیل درخواست، وظایف زیر پیشنهاد شده‌اند.
                </Typography>
                <Stack spacing={1.2} mt={2}>
                  {recomendedTasks && recomendedTasks.map((item) => (
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 1,
                        borderRadius: 2,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Typography fontSize={13}>
                        {item?.name}
                      </Typography>

                      <Stack direction="row" spacing={1}>
                        <IconButton
                          size="small"
                          sx={{
                            width: 20,
                            height: 20,
                            bgcolor: 'green',
                            color: 'white',
                            "&:hover": {
                              bgcolor: "#388E3C",
                            },
                          }}
                        >
                          <CheckRoundedIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </>) : (<>
                <Typography
                  fontSize={13}
                  mt={1}
                  color="text.secondary"
                >
                  در حال حاضر پیشنهادی برای وظایف در دسترس نیست.
                </Typography>
              </>)}
            </CardContent>
          </Card>
        </>) : (<>
          <Typography
            fontSize={13}
            mt={1}
            color="text.secondary"
          >
            امکان تحلیل اطلاعات در حال حاضر وجود ندارد.
          </Typography></>)}

      </Box>
      {recomendedTasks.length > 0 ? (<>
        <Box
          sx={{
            p: 2,
            borderTop: "1px solid #ececec",
          }}
        >
          <Alert severity="info" >
            می‌توانید پیشنهادات مناسب را در فرم اعمال کنید.
          </Alert>
        </Box>
      </>) : (<></>)}
    </Box>
  );
};
export default AiAssistantComponent;
