import React from 'react';
// API *************************************************
// MUI **************************************************
import {
 Box, Chip, Typography, Divider, Collapse, ChipProps
} from '@mui/material';
// MUi Icon **************************************************
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
// redux seters **********************************************

const AnalyzeSummaryComponent = (props) => {
  const { showAiSummary, analyzeSummary } = props;
  // HOOKS FORM **********************************************
  // CONFIDENCE **********************************************
  const getConfidenceStatus = (
    analyzeSummary: any
  ): {
    label: string;
    color: ChipProps["color"];
  } => {
    if (analyzeSummary.confidence >= 0.8) {
      return {
        label: "قابل اعتماد",
        color: "success",
      };
    }

  if (analyzeSummary.confidence >= 0.5) {
      return {
        label: "نسبتاً قابل اعتماد",
        color: "warning",
      };
    }

    return {
      label: "نیازمند بررسی",
      color: "error",
    };
  };
  const confidenceStatus = getConfidenceStatus(analyzeSummary);
  // USE EFFECT **********************************************
  React.useEffect(() => {
  }, []);
  // RETURN **************************************************
  return (
    <>
      <Collapse in={showAiSummary} timeout={400}>
        <Box
          sx={{
            mt: 0.5,
            borderRadius: 3,
            overflow: "hidden",
            background:
              "linear-gradient(180deg,#ffffff 0%,#faf8fd 100%)",

            border: "1px solid #E5DDF5",

            boxShadow: "0 10px 30px rgba(106,110,191,.08)",
          }}
        >
          {/* Header */}

          <Box
            sx={{
              px: 2.5,
              py: 1.5,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background:
                "linear-gradient(135deg,#f6f1fd83 0%,#f5efff83 100%)",
            }}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <AutoAwesomeRoundedIcon
                sx={{
                  color: "#ffaf24",
                }}
              />

              <Typography
                fontWeight={700}
                color="#3f3f8c"
              >
                خلاصه تحلیل درخواست کار
              </Typography>
            </Box>

            {confidenceStatus && (
              <Chip
                size="small"
                color={confidenceStatus.color}
                label={`${confidenceStatus.label}  ${(
                  analyzeSummary.confidence * 100
                ).toFixed(0)}%`}
              />
            )}
          </Box>

          <Divider />

          {/* Content */}

          <Box
            sx={{
              p: 1.5,
            }}
          >
            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: 2,
                fontSize: 14,
              }}
            >
              {analyzeSummary?.summary ??
                "در حال دریافت پیشنهاد هوشمند..."}
            </Typography>
          </Box>
        </Box>
      </Collapse>
    </>
  );
};
export default AnalyzeSummaryComponent;
